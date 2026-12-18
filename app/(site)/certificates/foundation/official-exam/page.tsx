"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { officialQuestions, OfficialQuestion } from "./questions";

type Phase = "intro" | "question" | "result";
type Mode = "normal" | "random";

const shuffle = (n: number) => {
  const a = Array.from({ length: n }, (_, i) => i);
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const stripLetter = (opt: string) => opt.replace(/^[A-D]\.\s*/, "");

export default function OfficialExamPage() {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("intro");
  const [mode, setMode] = useState<Mode>("normal");
  const [orders, setOrders] = useState<number[][]>([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number[]>([]);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [wrongs, setWrongs] = useState<{ q: OfficialQuestion; chosen: number[] }[]>([]);

  const startExam = (m: Mode) => {
    setMode(m);
    setOrders(m === "random" ? officialQuestions.map(oq => shuffle(oq.options.length)) : []);
    setPhase("question");
  };

  const q = officialQuestions[index];
  const order = q ? (mode === "random" && orders[index] ? orders[index] : q.options.map((_, i) => i)) : [];
  const isMulti = Array.isArray(q?.correct);
  const correctArr = q ? (Array.isArray(q.correct) ? q.correct : [q.correct]) : [];

  const handleSelect = (idx: number) => {
    if (answered) return;
    if (isMulti) {
      setSelected(prev =>
        prev.includes(idx) ? prev.filter(i => i !== idx) : [...prev, idx]
      );
    } else {
      const isCorrect = idx === q.correct;
      setSelected([idx]);
      setAnswered(true);
      if (isCorrect) setScore(s => s + 1);
      else setWrongs(w => [...w, { q, chosen: [idx] }]);
    }
  };

  const confirmMulti = () => {
    if (!answered && isMulti) {
      const correct = correctArr.slice().sort().join(",");
      const chosen = selected.slice().sort().join(",");
      setAnswered(true);
      if (correct === chosen) setScore(s => s + 1);
      else setWrongs(w => [...w, { q, chosen: selected }]);
    }
  };

  const next = () => {
    if (index + 1 >= officialQuestions.length) {
      setPhase("result");
    } else {
      setIndex(i => i + 1);
      setSelected([]);
      setAnswered(false);
    }
  };

  const restart = () => {
    setPhase("intro");
    setIndex(0);
    setSelected([]);
    setAnswered(false);
    setScore(0);
    setWrongs([]);
  };

  const pct = Math.round((score / officialQuestions.length) * 100);
  const passed = pct >= 65;

  if (phase === "intro") {
    return (
      <div style={{ minHeight: "100vh", background: "var(--bg)", color: "var(--fg)", padding: "24px 16px", fontFamily: "inherit" }}>
        <button onClick={() => router.back()} style={{ background: "none", border: "none", color: "var(--accent)", cursor: "pointer", fontSize: 14, marginBottom: 24 }}>
          ← Retour
        </button>
        <div style={{ maxWidth: 680, margin: "0 auto", textAlign: "center", paddingTop: 40 }}>
          <div style={{ fontSize: 56, marginBottom: 16 }}>🎯</div>
          <h1 style={{ fontSize: 26, fontWeight: 700, margin: "0 0 12px" }}>Examen Officiel ISTQB Foundation</h1>
          <p style={{ color: "var(--fg-muted, #888)", marginBottom: 8 }}>40 questions officielles · 75 minutes · Seuil de réussite : 65%</p>
          <p style={{ color: "var(--fg-muted, #888)", fontSize: 14, marginBottom: 32 }}>
            Chaque question est présentée une par une. Après votre réponse, les explications de toutes les options s'affichent.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 40 }}>
            {[
              { label: "Questions", value: "40" },
              { label: "Durée", value: "75 min" },
              { label: "Score requis", value: "65%" },
            ].map(item => (
              <div key={item.label} style={{ background: "var(--card-bg, rgba(255,255,255,0.05))", border: "1px solid #ffffff15", borderRadius: 12, padding: "16px 8px" }}>
                <div style={{ fontSize: 22, fontWeight: 700, color: "var(--accent, #00D995)" }}>{item.value}</div>
                <div style={{ fontSize: 12, color: "var(--fg-muted, #888)", marginTop: 4 }}>{item.label}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
            <button
              onClick={() => startExam("normal")}
              style={{ background: "var(--accent, #00D995)", color: "#020A08", border: "none", borderRadius: 12, padding: "16px 32px", fontSize: 16, fontWeight: 700, cursor: "pointer", minHeight: 48 }}
            >
              Commencer l'examen
            </button>
            <button
              onClick={() => startExam("random")}
              style={{ background: "var(--accent, #00D995)22", color: "var(--fg)", border: "1px solid var(--accent, #00D995)", borderRadius: 12, padding: "16px 32px", fontSize: 16, fontWeight: 700, cursor: "pointer", minHeight: 48 }}
            >
              🔀 Commencer l'examen aléatoire
            </button>
          </div>
          <p style={{ color: "var(--fg-muted, #888)", fontSize: 12, marginTop: 14 }}>
            Mode aléatoire : l'ordre des réponses change à chaque fois, et seule la bonne réponse est indiquée (sans explication).
          </p>
        </div>
      </div>
    );
  }

  if (phase === "result") {
    return (
      <div style={{ minHeight: "100vh", background: "var(--bg)", color: "var(--fg)", padding: "24px 16px", fontFamily: "inherit" }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <div style={{ textAlign: "center", padding: "32px 0" }}>
            <div style={{ fontSize: 56, marginBottom: 12 }}>{passed ? "🎉" : "📚"}</div>
            <h2 style={{ fontSize: 32, fontWeight: 700, margin: "0 0 8px", color: passed ? "#00D995" : "#EF4444" }}>
              {score}/{officialQuestions.length} — {pct}%
            </h2>
            <p style={{ color: "var(--fg-muted, #888)", fontSize: 16 }}>
              {passed ? "Réussi ! Score supérieur à 65%" : "Score insuffisant — En dessous de 65%"}
            </p>
          </div>

          {wrongs.length > 0 && (
            <div style={{ marginBottom: 32 }}>
              <h3 style={{ fontSize: 17, fontWeight: 600, marginBottom: 16, color: "#EF4444" }}>❌ Questions ratées ({wrongs.length})</h3>
              {wrongs.map(({ q: wq, chosen: ch }, i) => {
                const corrArr = Array.isArray(wq.correct) ? wq.correct : [wq.correct];
                return (
                  <div key={i} style={{ background: "var(--card-bg, rgba(255,255,255,0.05))", border: "1px solid #EF444430", borderRadius: 12, padding: 16, marginBottom: 12 }}>
                    <div style={{ fontSize: 12, color: "#F59E0B", marginBottom: 6 }}>{wq.part}</div>
                    <div style={{ fontWeight: 600, marginBottom: 10, fontSize: 14 }}>{wq.title}</div>
                    <div style={{ fontSize: 13, padding: "6px 10px", borderRadius: 6, background: "#EF444420", color: "#EF4444", marginBottom: 6 }}>
                      ✗ Votre réponse : {ch.map(c => (mode === "random" ? stripLetter(wq.options[c]) : wq.options[c])).join(", ")}
                    </div>
                    <div style={{ fontSize: 13, padding: "6px 10px", borderRadius: 6, background: "#00D99520", color: "#00D995", marginBottom: 10 }}>
                      ✓ Bonne réponse : {corrArr.map(c => (mode === "random" ? stripLetter(wq.options[c]) : wq.options[c])).join(", ")}
                    </div>
                    {mode === "normal" && (
                      <div style={{ fontSize: 12, color: "var(--fg-muted, #888)", fontStyle: "italic" }}>{wq.keyTakeaway}</div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <button onClick={() => router.back()} style={{ background: "var(--card-bg, rgba(255,255,255,0.05))", border: "1px solid #ffffff20", borderRadius: 12, padding: "14px 20px", cursor: "pointer", color: "var(--fg)", fontWeight: 500 }}>
              ← Retour au menu
            </button>
            <button onClick={restart} style={{ background: "var(--accent, #00D995)22", border: "1px solid var(--accent, #00D995)", borderRadius: 12, padding: "14px 20px", cursor: "pointer", color: "var(--fg)", fontWeight: 600 }}>
              🔄 Recommencer
            </button>
          </div>
        </div>
      </div>
    );
  }

  const progress = ((index) / officialQuestions.length) * 100;

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", color: "var(--fg)", padding: "24px 16px", fontFamily: "inherit" }}>
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
          <button onClick={() => router.back()} style={{ background: "none", border: "none", color: "var(--accent)", cursor: "pointer", fontSize: 14 }}>
            ← Retour
          </button>
          <span style={{ fontSize: 14, color: "var(--fg-muted, #888)", fontWeight: 600 }}>
            {index + 1} / {officialQuestions.length}
          </span>
          <span style={{ fontSize: 14, color: "#00D995", fontWeight: 600 }}>✓ {score}</span>
        </div>

        {/* Progress bar */}
        <div style={{ height: 4, background: "#ffffff15", borderRadius: 2, marginBottom: 24, overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${progress}%`, background: "var(--accent, #00D995)", borderRadius: 2, transition: "width 0.3s" }} />
        </div>

        {/* Part label */}
        <div style={{ fontSize: 12, color: "var(--accent, #00D995)", fontWeight: 600, marginBottom: 6 }}>{q.part}</div>
        <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 12 }}>Question {q.id} — {q.title}</div>

        {/* Question */}
        <div style={{ background: "var(--card-bg, rgba(255,255,255,0.05))", border: "1px solid #ffffff15", borderRadius: 12, padding: "16px 20px", marginBottom: 20, fontSize: 15, lineHeight: 1.6, whiteSpace: "pre-line" }}>
          {q.question}
        </div>

        {/* Multi indicator */}
        {isMulti && (
          <div style={{ fontSize: 13, color: "#F59E0B", marginBottom: 12, fontWeight: 600 }}>
            ⚠️ Sélectionnez 2 réponses correctes
          </div>
        )}

        {/* Options */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
          {order.map((i, pos) => {
            const opt = mode === "random" ? `${String.fromCharCode(65 + pos)}. ${stripLetter(q.options[i])}` : q.options[i];
            const isSelected = selected.includes(i);
            const isCorrect = correctArr.includes(i);
            let bg = "var(--card-bg, rgba(255,255,255,0.05))";
            let borderColor = "#ffffff20";
            let textColor = "var(--fg)";

            if (answered) {
              if (isCorrect) {
                bg = "#00D99515";
                borderColor = "#00D995";
                textColor = "#00D995";
              } else if (isSelected && !isCorrect) {
                bg = "#EF444415";
                borderColor = "#EF4444";
                textColor = "#EF4444";
              }
            } else if (isSelected) {
              bg = "var(--accent, #00D995)15";
              borderColor = "var(--accent, #00D995)";
            }

            return (
              <button
                key={i}
                onClick={() => handleSelect(i)}
                style={{
                  background: bg,
                  border: `1px solid ${borderColor}`,
                  borderRadius: 10,
                  padding: "12px 16px",
                  textAlign: "left",
                  cursor: answered ? "default" : "pointer",
                  color: textColor,
                  fontSize: 14,
                  lineHeight: 1.5,
                  transition: "all 0.2s",
                }}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {/* Confirm button for multi */}
        {isMulti && !answered && selected.length > 0 && (
          <button
            onClick={confirmMulti}
            style={{ width: "100%", background: "var(--accent, #00D995)", color: "#020A08", border: "none", borderRadius: 10, padding: "12px", fontSize: 15, fontWeight: 700, cursor: "pointer", marginBottom: 20 }}
          >
            Confirmer mes {selected.length} réponse{selected.length > 1 ? "s" : ""}
          </button>
        )}

        {/* Explanations */}
        {answered && mode === "normal" && (
          <div style={{ background: "var(--card-bg, rgba(255,255,255,0.05))", border: "1px solid #ffffff15", borderRadius: 12, padding: "16px 20px", marginBottom: 20 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "var(--accent, #00D995)", marginBottom: 12 }}>📖 Explications</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {q.explanations.map((expl, i) => {
                const isCorrect = correctArr.includes(i);
                return (
                  <div key={i} style={{ padding: "10px 14px", borderRadius: 8, background: isCorrect ? "#00D99510" : "#ffffff08", borderLeft: `3px solid ${isCorrect ? "#00D995" : "#ffffff20"}`, fontSize: 13, lineHeight: 1.6 }}>
                    <span style={{ fontWeight: 600, color: isCorrect ? "#00D995" : "#888", marginRight: 8 }}>
                      {String.fromCharCode(65 + i)}.
                    </span>
                    {expl}
                  </div>
                );
              })}
            </div>
            {q.keyTakeaway && (
              <div style={{ marginTop: 14, padding: "10px 14px", borderRadius: 8, background: "#F59E0B10", borderLeft: "3px solid #F59E0B", fontSize: 13, color: "#F59E0B", lineHeight: 1.6 }}>
                💡 À retenir : {q.keyTakeaway}
              </div>
            )}
          </div>
        )}

        {/* Next button */}
        {answered && (
          <button
            onClick={next}
            style={{ width: "100%", background: "var(--accent, #00D995)", color: "#020A08", border: "none", borderRadius: 12, padding: "14px", fontSize: 15, fontWeight: 700, cursor: "pointer" }}
          >
            {index + 1 >= officialQuestions.length ? "Voir les résultats →" : "Question suivante →"}
          </button>
        )}
      </div>
    </div>
  );
}
