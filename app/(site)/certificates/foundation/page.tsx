"use client";
import { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import { questions, Question } from "./questions";

type Mode = "menu" | "training" | "exam" | "result";

// ── Priority system ──────────────────────────────────────────────────────────
// Every answer is remembered per question (saved in the database, so it follows you on every device):
//   1. 🆕 never answered   -> asked first
//   2. ❌ last answer wrong -> asked next (oldest mistake first), and again ~5 questions later in the same session
//   3. ✅ last answer right -> asked last (fewest right answers in a row first)
type Record_ = { s: "r" | "w"; c: number; n: number; t: number }; // status, right streak, times answered, last time
type Progress = Record<string, Record_>;
const PROGRESS_KEY = "qcm-foundation-progress";
const REASK_GAP = 5;

const statusOf = (p: Progress, q: Question): "r" | "w" | "new" => p[q.id]?.s ?? "new";
const makeRecord = (prev: Record_ | undefined, right: boolean): Record_ =>
  ({ s: right ? "r" : "w", c: right ? (prev?.c ?? 0) + 1 : 0, n: (prev?.n ?? 0) + 1, t: Date.now() });
function prioritise(pool: Question[], p: Progress): Question[] {
  const fresh = shuffle(pool.filter(q => !p[q.id]));
  const wrong = pool.filter(q => p[q.id]?.s === "w").sort((a, b) => p[a.id].t - p[b.id].t);
  const right = pool.filter(q => p[q.id]?.s === "r").sort((a, b) => p[a.id].c - p[b.id].c || p[a.id].t - p[b.id].t);
  return [...fresh, ...wrong, ...right];
}
function countByStatus(pool: Question[], p: Progress) {
  let fresh = 0, wrong = 0, right = 0;
  for (const q of pool) { const s = statusOf(p, q); if (s === "new") fresh++; else if (s === "w") wrong++; else right++; }
  return { fresh, wrong, right };
}

const CHAPTERS = [
  { id: 1, name: "Fondamentaux des tests", color: "#00D995" },
  { id: 2, name: "Tests et cycle de vie", color: "#3B82F6" },
  { id: 3, name: "Tests statiques", color: "#8B5CF6" },
  { id: 4, name: "Techniques de test", color: "#F59E0B" },
  { id: 5, name: "Gestion des tests", color: "#EF4444" },
  { id: 6, name: "Outils de test", color: "#EC4899" },
];

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

export default function FoundationPage() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("menu");
  const [selectedChapter, setSelectedChapter] = useState<number | null>(null);
  const [queue, setQueue] = useState<Question[]>([]);
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [showExplan, setShowExplan] = useState(false);
  const [score, setScore] = useState(0);
  const [wrongAnswers, setWrongAnswers] = useState<{ q: Question; chosen: number }[]>([]);
  const [examTime, setExamTime] = useState(75 * 60);
  const [timerActive, setTimerActive] = useState(false);
  const [progress, setProgress] = useState<Progress>({});
  const progressRef = useRef<Progress>({});
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Load saved progress: this device first (instant), then the database (wins per question if newer)
  useEffect(() => {
    let local: Progress = {};
    try { local = JSON.parse(localStorage.getItem(PROGRESS_KEY) || "{}"); } catch { /* ignore */ }
    progressRef.current = local;
    fetch(`/api/preferences?keys=${PROGRESS_KEY}`).then(r => r.ok ? r.json() : {}).then((rows: Record<string, string>) => {
      let remote: Progress = {};
      try { remote = JSON.parse(rows[PROGRESS_KEY] || "{}"); } catch { /* ignore */ }
      const merged: Progress = { ...progressRef.current };
      for (const [id, r] of Object.entries(remote)) if (!merged[id] || r.t > merged[id].t) merged[id] = r;
      progressRef.current = merged;
      setProgress(merged);
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(merged));
    }).catch(() => setProgress(progressRef.current));
  }, []);

  const saveRemote = useCallback((keepalive = false) => {
    if (saveTimer.current) { clearTimeout(saveTimer.current); saveTimer.current = null; }
    fetch("/api/preferences", {
      method: "PUT", keepalive,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: PROGRESS_KEY, value: JSON.stringify(progressRef.current) }),
    }).catch(() => {});
  }, []);

  // Make sure the last answers are saved if the page is closed or hidden
  useEffect(() => {
    const flush = () => { if (saveTimer.current) saveRemote(true); };
    const onHide = () => { if (document.visibilityState === "hidden") flush(); };
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("pagehide", flush);
    return () => { document.removeEventListener("visibilitychange", onHide); window.removeEventListener("pagehide", flush); };
  }, [saveRemote]);

  const recordAnswer = (q: Question, right: boolean) => {
    const next: Progress = { ...progressRef.current, [q.id]: makeRecord(progressRef.current[q.id], right) };
    progressRef.current = next;
    setProgress(next);
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(next));
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => saveRemote(), 800);
  };

  const resetProgress = () => {
    if (!confirm("Remettre à zéro ta progression ? Toutes les questions redeviendront « pas encore répondues ».")) return;
    progressRef.current = {};
    setProgress({});
    localStorage.setItem(PROGRESS_KEY, "{}");
    saveRemote();
  };

  // Exam timer
  useEffect(() => {
    if (!timerActive || mode !== "exam") return;
    if (examTime <= 0) { finishSession(); return; }
    const t = setTimeout(() => setExamTime(s => s - 1), 1000);
    return () => clearTimeout(t);
  });

  const startTraining = useCallback((chapterId: number | null) => {
    const pool = chapterId
      ? questions.filter(q => q.chapter === chapterId)
      : questions;
    setQueue(prioritise(pool, progressRef.current));
    setIndex(0);
    setChosen(null);
    setShowExplan(false);
    setScore(0);
    setWrongAnswers([]);
    setSelectedChapter(chapterId);
    setMode("training");
  }, []);

  const startExam = useCallback(() => {
    // 40 questions proportional to exam weight; inside each chapter, picked by priority
    // (not yet answered, then to review, then correct). The final order is mixed like a real exam.
    const weights: Record<number, number> = { 1: 8, 2: 6, 3: 4, 4: 11, 5: 9, 6: 2 };
    const pool: Question[] = [];
    for (const ch of CHAPTERS) {
      const chQ = prioritise(questions.filter(q => q.chapter === ch.id), progressRef.current);
      pool.push(...chQ.slice(0, weights[ch.id] ?? 2));
    }
    setQueue(shuffle(pool));
    setIndex(0);
    setChosen(null);
    setShowExplan(false);
    setScore(0);
    setWrongAnswers([]);
    setExamTime(75 * 60);
    setTimerActive(true);
    setMode("exam");
  }, []);

  const finishSession = useCallback(() => {
    setTimerActive(false);
    setMode("result");
  }, []);

  const handleAnswer = (optIdx: number) => {
    if (chosen !== null) return;
    setChosen(optIdx);
    const q = queue[index];
    recordAnswer(q, optIdx === q.correct);
    if (optIdx === q.correct) {
      setScore(s => s + 1);
    } else {
      setWrongAnswers(w => [...w, { q, chosen: optIdx }]);
      // Training: ask it again a few questions later, unless it's already coming up soon
      if (mode === "training" && !queue.slice(index + 1, index + 1 + REASK_GAP).some(x => x.id === q.id)) {
        setQueue(qs => [...qs.slice(0, index + 1 + REASK_GAP), q, ...qs.slice(index + 1 + REASK_GAP)]);
      }
    }
    if (mode === "exam") {
      setTimeout(next, 400);
    } else {
      setShowExplan(true);
    }
  };

  const next = () => {
    if (index + 1 >= queue.length) {
      finishSession();
    } else {
      setIndex(i => i + 1);
      setChosen(null);
      setShowExplan(false);
    }
  };

  const fmtTime = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const passPercent = Math.round((score / queue.length) * 100);
  const passed = passPercent >= 65;

  if (mode === "menu") {
    return (
      <div style={{ minHeight: "100vh", background: "var(--bg)", color: "var(--fg)", padding: "24px 16px", fontFamily: "inherit" }}>
        <button onClick={() => router.back()} style={{ background: "none", border: "none", color: "var(--accent)", cursor: "pointer", fontSize: 14, marginBottom: 24, display: "flex", alignItems: "center", gap: 6 }}>
          ← Retour
        </button>

        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🎓</div>
            <h1 style={{ fontSize: 28, fontWeight: 700, margin: 0 }}>ISTQB Foundation Level</h1>
            <p style={{ color: "var(--fg-muted, #888)", marginTop: 8 }}>{questions.length} questions · 6 chapitres · Exam : 40 questions / 75 min / 65% requis</p>
          </div>

          {(() => {
            const all = countByStatus(questions, progress);
            return (
              <div style={{ background: "var(--card-bg, rgba(255,255,255,0.05))", border: "1px solid #ffffff15", borderRadius: 12, padding: "14px 16px", marginBottom: 20 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>Ta progression · ordre des questions</div>
                  {all.fresh < questions.length && (
                    <button onClick={resetProgress} style={{ background: "none", border: "none", color: "var(--fg-muted, #888)", cursor: "pointer", fontSize: 12 }}>↺ Remettre à zéro</button>
                  )}
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
                  {[
                    { n: all.fresh, label: "🆕 Pas encore répondues", sub: "en premier", color: "#3B82F6" },
                    { n: all.wrong, label: "❌ À revoir", sub: "ensuite", color: "#EF4444" },
                    { n: all.right, label: "✅ Réussies", sub: "en dernier", color: "#00D995" },
                  ].map(b => (
                    <div key={b.label} style={{ borderRadius: 10, padding: "10px 12px", background: `${b.color}14`, border: `1px solid ${b.color}40` }}>
                      <div style={{ fontSize: 22, fontWeight: 700, color: b.color }}>{b.n}</div>
                      <div style={{ fontSize: 12, fontWeight: 600 }}>{b.label}</div>
                      <div style={{ fontSize: 11, color: "var(--fg-muted, #888)" }}>{b.sub}</div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 24 }}>
            {CHAPTERS.map(ch => {
              const chQ = questions.filter(q => q.chapter === ch.id);
              const c = countByStatus(chQ, progress);
              return (
                <button key={ch.id} onClick={() => startTraining(ch.id)} style={{ background: "var(--card-bg, rgba(255,255,255,0.05))", border: `1px solid ${ch.color}40`, borderRadius: 12, padding: "16px 20px", textAlign: "left", cursor: "pointer", color: "var(--fg)" }}>
                  <div style={{ fontSize: 12, color: ch.color, fontWeight: 600, marginBottom: 4 }}>CH{ch.id} · {chQ.length} questions</div>
                  <div style={{ fontSize: 15, fontWeight: 500 }}>{ch.name}</div>
                  <div style={{ fontSize: 11, color: "var(--fg-muted, #888)", marginTop: 6 }}>🆕 {c.fresh} · ❌ {c.wrong} · ✅ {c.right}</div>
                </button>
              );
            })}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <button onClick={() => startTraining(null)} style={{ background: "var(--accent, #00D995)22", border: "1px solid var(--accent, #00D995)", borderRadius: 12, padding: "18px 24px", cursor: "pointer", color: "var(--fg)", fontWeight: 600, fontSize: 15 }}>
              🔀 Entraînement tous chapitres
            </button>
            <button onClick={startExam} style={{ background: "#EF444422", border: "1px solid #EF4444", borderRadius: 12, padding: "18px 24px", cursor: "pointer", color: "var(--fg)", fontWeight: 600, fontSize: 15 }}>
              ⏱ Examen blanc (40q / 75min)
            </button>
            <button onClick={() => router.push("/certificates/foundation/official-exam")} style={{ gridColumn: "1 / -1", background: "#7C3AED22", border: "1px solid #7C3AED", borderRadius: 12, padding: "18px 24px", cursor: "pointer", color: "var(--fg)", fontWeight: 600, fontSize: 15 }}>
              🎯 Exam Foundation ISTQB — 40 questions officielles avec explications détaillées
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (mode === "result") {
    return (
      <div style={{ minHeight: "100vh", background: "var(--bg)", color: "var(--fg)", padding: "24px 16px", fontFamily: "inherit" }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <div style={{ textAlign: "center", padding: "40px 0" }}>
            <div style={{ fontSize: 64, marginBottom: 16 }}>{passed ? "🎉" : "📚"}</div>
            <h2 style={{ fontSize: 32, fontWeight: 700, margin: "0 0 8px", color: passed ? "#00D995" : "#EF4444" }}>
              {score}/{queue.length} — {passPercent}%
            </h2>
            <p style={{ color: "var(--fg-muted, #888)", fontSize: 16 }}>
              {passed ? "Réussi ! Score supérieur à 65%" : "Insuffisant — Score inférieur à 65%"}
            </p>
          </div>

          {wrongAnswers.length > 0 && (
            <div style={{ marginBottom: 32 }}>
              <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 16, color: "#EF4444" }}>❌ Questions ratées ({wrongAnswers.length})</h3>
              {wrongAnswers.map(({ q, chosen: c }, i) => (
                <div key={i} style={{ background: "var(--card-bg, rgba(255,255,255,0.05))", border: "1px solid #EF444430", borderRadius: 12, padding: 16, marginBottom: 12 }}>
                  <div style={{ fontSize: 13, color: "#F59E0B", marginBottom: 6 }}>CH{q.chapter} — {q.chapterName}</div>
                  <div style={{ fontWeight: 500, marginBottom: 10 }}>{q.question}</div>
                  <div style={{ fontSize: 13, padding: "6px 10px", borderRadius: 6, background: "#EF444420", color: "#EF4444", marginBottom: 6 }}>
                    ✗ Votre réponse : {q.options[c]}
                  </div>
                  <div style={{ fontSize: 13, padding: "6px 10px", borderRadius: 6, background: "#00D99520", color: "#00D995", marginBottom: 10 }}>
                    ✓ Bonne réponse : {q.options[q.correct]}
                  </div>
                  <div style={{ fontSize: 13, color: "var(--fg-muted, #888)", fontStyle: "italic" }}>{q.explanation}</div>
                </div>
              ))}
            </div>
          )}

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <button onClick={() => setMode("menu")} style={{ background: "var(--card-bg, rgba(255,255,255,0.05))", border: "1px solid #ffffff20", borderRadius: 12, padding: "14px 20px", cursor: "pointer", color: "var(--fg)", fontWeight: 500 }}>
              ← Retour au menu
            </button>
            <button onClick={() => selectedChapter !== null ? startTraining(selectedChapter) : startTraining(null)} style={{ background: "var(--accent, #00D995)22", border: "1px solid var(--accent, #00D995)", borderRadius: 12, padding: "14px 20px", cursor: "pointer", color: "var(--fg)", fontWeight: 600 }}>
              🔄 Rejouer
            </button>
          </div>
        </div>
      </div>
    );
  }

  const q = queue[index];
  const progressPct = ((index) / queue.length) * 100;

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", color: "var(--fg)", padding: "16px", fontFamily: "inherit" }}>
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <button onClick={() => setMode("menu")} style={{ background: "none", border: "none", color: "var(--accent)", cursor: "pointer", fontSize: 14 }}>← Menu</button>
          <div style={{ fontSize: 14, fontWeight: 600 }}>
            {index + 1}/{queue.length}
            {mode === "exam" && <span style={{ marginLeft: 12, color: examTime < 300 ? "#EF4444" : "var(--fg-muted, #888)" }}>⏱ {fmtTime(examTime)}</span>}
          </div>
          <div style={{ fontSize: 13, color: "#00D995" }}>✓ {score}</div>
        </div>

        {/* Progress bar */}
        <div style={{ height: 4, background: "#ffffff15", borderRadius: 2, marginBottom: 24 }}>
          <div style={{ height: "100%", width: `${progressPct}%`, background: "var(--accent, #00D995)", borderRadius: 2, transition: "width 0.3s" }} />
        </div>

        {/* Chapter badge */}
        <div style={{ fontSize: 12, color: CHAPTERS.find(c => c.id === q.chapter)?.color ?? "#888", fontWeight: 600, marginBottom: 8 }}>
          CH{q.chapter} — {q.chapterName}
        </div>

        {/* Question */}
        <div style={{ fontSize: 18, fontWeight: 600, lineHeight: 1.5, marginBottom: 24 }}>{q.question}</div>

        {/* Options */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
          {q.options.map((opt, i) => {
            let bg = "var(--card-bg, rgba(255,255,255,0.05))";
            let border = "1px solid #ffffff15";
            let color = "var(--fg)";
            if (chosen !== null) {
              if (i === q.correct) { bg = "#00D99520"; border = "1px solid #00D995"; color = "#00D995"; }
              else if (i === chosen && i !== q.correct) { bg = "#EF444420"; border = "1px solid #EF4444"; color = "#EF4444"; }
            }
            return (
              <button key={i} onClick={() => handleAnswer(i)} style={{ background: bg, border, borderRadius: 10, padding: "14px 16px", textAlign: "left", cursor: chosen !== null ? "default" : "pointer", color, fontSize: 15, lineHeight: 1.4, transition: "all 0.2s" }}>
                <span style={{ fontWeight: 700, marginRight: 8, opacity: 0.6 }}>{String.fromCharCode(65 + i)}.</span>
                {opt}
              </button>
            );
          })}
        </div>

        {/* Explanation */}
        {showExplan && chosen !== null && mode === "training" && (
          <div style={{ background: chosen === q.correct ? "#00D99515" : "#EF444415", border: `1px solid ${chosen === q.correct ? "#00D99540" : "#EF444440"}`, borderRadius: 12, padding: 16, marginBottom: 20 }}>
            <div style={{ fontWeight: 600, marginBottom: 6, color: chosen === q.correct ? "#00D995" : "#EF4444" }}>
              {chosen === q.correct ? "✓ Correct !" : "✗ Incorrect"}
            </div>
            <div style={{ fontSize: 14, lineHeight: 1.6, color: "var(--fg)" }}>{q.explanation}</div>
          </div>
        )}

        {/* Next button */}
        {chosen !== null && mode === "training" && (
          <button onClick={next} style={{ width: "100%", background: "var(--accent, #00D995)", color: "#020A08", border: "none", borderRadius: 12, padding: "14px 20px", fontWeight: 700, fontSize: 16, cursor: "pointer" }}>
            {index + 1 < queue.length ? "Question suivante →" : "Voir les résultats"}
          </button>
        )}
      </div>
    </div>
  );
}
