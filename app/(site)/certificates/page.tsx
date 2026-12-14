'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

type Step = { id: number; title: string; resource: string | null; done: boolean; stepOrder: number }
type Cert = {
  id: number; name: string; issuer: string; emoji: string
  description: string | null; targetDate: string | null
  status: string; steps: Step[]
}

const STATUS_OPTIONS = [
  { key: 'not_started', label: 'À faire',    color: 'var(--t-text-muted)',  bg: 'var(--t-bg-soft)' },
  { key: 'in_progress', label: 'En cours',   color: '#f59e0b',              bg: 'rgba(245,158,11,0.12)' },
  { key: 'done',        label: 'Obtenu ✓',   color: 'var(--t-primary)',     bg: 'rgba(0,217,149,0.12)' },
]

const EMOJI_SUGGESTIONS = ['🏆', '☁️', '🔐', '📊', '🧠', '💻', '📡', '⚙️', '🌐', '📱', '🎯', '🛡️']

const FOUNDATION_KEYWORDS = ['foundation level', 'ctfl', 'fondamentaux', 'istqb certified tester foundation']

export default function CertificatesPage() {
  const router = useRouter()
  const [certs, setCerts] = useState<Cert[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'in_progress' | 'done'>('all')

  // Detail panel
  const [detail, setDetail] = useState<Cert | null>(null)
  const [newStep, setNewStep] = useState('')
  const [newStepResource, setNewStepResource] = useState('')
  const [addingStep, setAddingStep] = useState(false)

  // Add cert dialog
  const [showAdd, setShowAdd] = useState(false)
  const [addForm, setAddForm] = useState({ name: '', issuer: '', emoji: '🏆', targetDate: '', description: '' })
  const [addLoading, setAddLoading] = useState(false)

  useEffect(() => {
    fetch('/api/certificates')
      .then(r => r.json())
      .then(data => { setCerts(data); setLoading(false) })
  }, [])

  const syncDetail = (updated: Cert) => {
    setCerts(prev => prev.map(c => c.id === updated.id ? updated : c))
    setDetail(updated)
  }

  // ── Cert CRUD ────────────────────────────────────────────────
  const handleAddCert = async () => {
    if (!addForm.name.trim()) return
    setAddLoading(true)
    const res = await fetch('/api/certificates', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(addForm),
    })
    const cert = await res.json()
    setCerts(prev => [...prev, cert])
    setAddForm({ name: '', issuer: '', emoji: '🏆', targetDate: '', description: '' })
    setShowAdd(false)
    setAddLoading(false)
    setDetail(cert)
  }

  const handleDeleteCert = async (id: number) => {
    await fetch(`/api/certificates/${id}`, { method: 'DELETE' })
    setCerts(prev => prev.filter(c => c.id !== id))
    setDetail(null)
  }

  const handleStatusChange = async (cert: Cert, status: string) => {
    const res = await fetch(`/api/certificates/${cert.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    })
    syncDetail(await res.json())
  }

  // ── Step CRUD ────────────────────────────────────────────────
  const handleAddStep = async () => {
    if (!detail || !newStep.trim()) return
    const res = await fetch(`/api/certificates/${detail.id}/steps`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: newStep.trim(), resource: newStepResource.trim() || null, stepOrder: detail.steps.length }),
    })
    const step = await res.json()
    const updated = { ...detail, steps: [...detail.steps, step] }
    syncDetail(updated)
    setNewStep(''); setNewStepResource(''); setAddingStep(false)
  }

  const handleToggleStep = async (step: Step) => {
    if (!detail) return
    const res = await fetch(`/api/certificates/steps/${step.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ done: !step.done }),
    })
    const updated_step = await res.json()
    const updated = { ...detail, steps: detail.steps.map(s => s.id === step.id ? updated_step : s) }
    // Auto-update cert status
    const doneCount = updated.steps.filter(s => s.done).length
    const total = updated.steps.length
    let newStatus = detail.status
    if (total > 0 && doneCount === total) newStatus = 'done'
    else if (doneCount > 0) newStatus = 'in_progress'
    else newStatus = 'not_started'
    if (newStatus !== detail.status) {
      const r2 = await fetch(`/api/certificates/${detail.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })
      syncDetail(await r2.json())
    } else {
      syncDetail(updated)
    }
  }

  const handleDeleteStep = async (stepId: number) => {
    if (!detail) return
    await fetch(`/api/certificates/steps/${stepId}`, { method: 'DELETE' })
    syncDetail({ ...detail, steps: detail.steps.filter(s => s.id !== stepId) })
  }

  // ── Derived ──────────────────────────────────────────────────
  const filtered = certs.filter(c => filter === 'all' || c.status === filter)

  const accent = 'var(--t-primary)'

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: 'var(--t-bg)' }}>
        <p style={{ color: 'var(--t-text-muted)' }}>Chargement…</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen pb-32 px-4 pt-10" style={{ backgroundColor: 'var(--t-bg)' }}>
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-black" style={{ color: 'var(--t-text-main)' }}>🏆 Certificates</h1>
            <p className="text-sm mt-1" style={{ color: 'var(--t-text-muted)' }}>Vos certifications & roadmaps</p>
          </div>
          <button onClick={() => setShowAdd(true)}
            className="px-4 py-2 rounded-xl text-xs font-bold text-white"
            style={{ backgroundColor: accent }}>
            + Ajouter
          </button>
        </div>

        {/* Filter chips */}
        <div className="flex gap-2 mb-6">
          {([
            { key: 'all',         label: 'Toutes' },
            { key: 'in_progress', label: 'En cours' },
            { key: 'done',        label: 'Obtenues' },
          ] as const).map(f => (
            <button key={f.key} onClick={() => setFilter(f.key)}
              className="px-4 py-1.5 rounded-2xl text-xs font-bold transition-all"
              style={{
                backgroundColor: filter === f.key ? accent : 'var(--t-bg-soft)',
                color: filter === f.key ? '#fff' : 'var(--t-text-muted)',
              }}>
              {f.label}
            </button>
          ))}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <span style={{ fontSize: 48 }}>🏆</span>
            <p className="text-sm font-semibold" style={{ color: 'var(--t-text-muted)' }}>
              {certs.length === 0 ? 'Aucune certification encore' : 'Aucun résultat'}
            </p>
            {certs.length === 0 && (
              <button onClick={() => setShowAdd(true)}
                className="mt-2 px-5 py-2.5 rounded-2xl text-sm font-bold text-white"
                style={{ backgroundColor: accent }}>
                Ajouter ma première certification
              </button>
            )}
          </div>
        )}

        {/* Cards grid */}
        <div className="grid grid-cols-2 gap-3">
          {filtered.map(cert => {
            const done = cert.steps.filter(s => s.done).length
            const total = cert.steps.length
            const pct = total > 0 ? Math.round((done / total) * 100) : 0
            const st = STATUS_OPTIONS.find(s => s.key === cert.status) ?? STATUS_OPTIONS[0]
            return (
              <button key={cert.id}
                onClick={() => {
                  const isFoundation = FOUNDATION_KEYWORDS.some(k => cert.name.toLowerCase().includes(k))
                  if (isFoundation) { router.push('/certificates/foundation'); return }
                  setDetail(cert)
                }}
                className="text-left rounded-2xl p-4 border flex flex-col gap-3 transition-all active:scale-[0.97]"
                style={{ backgroundColor: 'var(--t-card-bg)', borderColor: 'var(--t-border-soft)' }}>
                <div className="flex items-start justify-between">
                  <span style={{ fontSize: 28 }}>{cert.emoji}</span>
                  <span className="text-xs font-bold px-2 py-1 rounded-xl"
                    style={{ color: st.color, backgroundColor: st.bg }}>
                    {st.label}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-black leading-tight" style={{ color: 'var(--t-text-main)' }}>{cert.name}</p>
                  {cert.issuer && (
                    <p className="text-xs mt-0.5 truncate" style={{ color: 'var(--t-text-muted)' }}>{cert.issuer}</p>
                  )}
                </div>
                {total > 0 && (
                  <div className="flex flex-col gap-1">
                    <div className="h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--t-bg-soft)' }}>
                      <div className="h-full rounded-full transition-all"
                        style={{ width: `${pct}%`, backgroundColor: cert.status === 'done' ? accent : '#f59e0b' }} />
                    </div>
                    <p className="text-xs" style={{ color: 'var(--t-text-muted)' }}>{done}/{total} étapes</p>
                  </div>
                )}
                {cert.targetDate && (
                  <p className="text-xs" style={{ color: 'var(--t-text-muted)' }}>🗓 {cert.targetDate}</p>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* ── Detail overlay ── */}
      {detail && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)' }}
          onClick={e => { if (e.target === e.currentTarget) setDetail(null) }}>
          <div className="rounded-t-3xl flex flex-col overflow-hidden"
            style={{ maxHeight: '82vh', backgroundColor: 'var(--t-card-bg)', borderTop: '1px solid var(--t-border-soft)' }}>

            {/* Drag handle */}
            <div className="flex justify-center pt-3 pb-1 shrink-0">
              <div className="w-10 h-1 rounded-full" style={{ backgroundColor: 'var(--t-border)' }} />
            </div>

            {/* Detail header */}
            <div className="px-5 pb-4 shrink-0">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span style={{ fontSize: 36 }}>{detail.emoji}</span>
                  <div>
                    <p className="text-lg font-black" style={{ color: 'var(--t-text-main)' }}>{detail.name}</p>
                    {detail.issuer && <p className="text-xs" style={{ color: 'var(--t-text-muted)' }}>{detail.issuer}</p>}
                    {detail.targetDate && <p className="text-xs mt-0.5" style={{ color: 'var(--t-text-muted)' }}>🗓 {detail.targetDate}</p>}
                  </div>
                </div>
                <button onClick={() => handleDeleteCert(detail.id)}
                  className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: '#fee2e2', color: '#dc2626' }}>
                  🗑
                </button>
              </div>

              {/* Status pills */}
              <div className="flex gap-2 mt-3 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
                {STATUS_OPTIONS.map(s => (
                  <button key={s.key}
                    onClick={() => handleStatusChange(detail, s.key)}
                    className="px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-all"
                    style={{
                      backgroundColor: detail.status === s.key ? s.bg : 'var(--t-bg-soft)',
                      color: detail.status === s.key ? s.color : 'var(--t-text-muted)',
                      outline: detail.status === s.key ? `1.5px solid ${s.color}` : 'none',
                    }}>
                    {s.label}
                  </button>
                ))}
              </div>

              {detail.description && (
                <p className="text-xs mt-2" style={{ color: 'var(--t-text-muted)' }}>{detail.description}</p>
              )}
            </div>

            <div className="border-t" style={{ borderColor: 'var(--t-border-soft)' }} />

            {/* Steps list */}
            <div className="overflow-y-auto flex-1 px-5 py-4">
              <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: 'var(--t-text-muted)' }}>
                Workflow — {detail.steps.filter(s => s.done).length}/{detail.steps.length}
              </p>

              {detail.steps.length === 0 && (
                <p className="text-sm text-center py-6" style={{ color: 'var(--t-text-muted)' }}>
                  Aucune étape. Ajoutez votre premier objectif.
                </p>
              )}

              <div className="flex flex-col gap-2">
                {detail.steps.map((step, idx) => (
                  <div key={step.id}
                    className="flex items-start gap-3 p-3 rounded-xl"
                    style={{ backgroundColor: step.done ? 'rgba(0,217,149,0.06)' : 'var(--t-bg-soft)' }}>
                    <button
                      onClick={() => handleToggleStep(step)}
                      className="w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 transition-all"
                      style={{
                        borderColor: step.done ? accent : 'var(--t-border)',
                        backgroundColor: step.done ? accent : 'transparent',
                      }}>
                      {step.done && (
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round">
                          <polyline points="1.5,5 4,7.5 8.5,2" />
                        </svg>
                      )}
                    </button>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold" style={{
                        color: step.done ? 'var(--t-text-muted)' : 'var(--t-text-main)',
                        textDecoration: step.done ? 'line-through' : 'none',
                      }}>
                        <span className="text-xs mr-1.5" style={{ color: 'var(--t-text-muted)' }}>{idx + 1}.</span>
                        {step.title}
                      </p>
                      {step.resource && (
                        <a href={step.resource.startsWith('http') ? step.resource : `https://${step.resource}`}
                          target="_blank" rel="noopener noreferrer"
                          className="text-xs mt-0.5 truncate block"
                          style={{ color: accent }}
                          onClick={e => e.stopPropagation()}>
                          🔗 {step.resource}
                        </a>
                      )}
                    </div>
                    <button onClick={() => handleDeleteStep(step.id)}
                      className="text-xs opacity-40 hover:opacity-100 shrink-0"
                      style={{ color: '#dc2626' }}>✕</button>
                  </div>
                ))}
              </div>

              {/* Add step */}
              <div className="mt-3">
                {addingStep ? (
                  <div className="rounded-2xl p-3 border flex flex-col gap-2"
                    style={{ backgroundColor: 'var(--t-bg-soft)', borderColor: 'var(--t-border-soft)' }}>
                    <input
                      autoFocus
                      value={newStep}
                      onChange={e => setNewStep(e.target.value)}
                      placeholder="Titre de l'étape…"
                      onKeyDown={e => { if (e.key === 'Enter') handleAddStep() }}
                      className="px-3 py-2 rounded-xl text-sm outline-none border w-full"
                      style={{ borderColor: 'var(--t-border)', color: 'var(--t-text-main)', backgroundColor: 'var(--t-bg)' }}
                    />
                    <input
                      value={newStepResource}
                      onChange={e => setNewStepResource(e.target.value)}
                      placeholder="Ressource / lien (optionnel)"
                      className="px-3 py-2 rounded-xl text-sm outline-none border w-full"
                      style={{ borderColor: 'var(--t-border)', color: 'var(--t-text-main)', backgroundColor: 'var(--t-bg)' }}
                    />
                    <div className="flex gap-2">
                      <button onClick={handleAddStep}
                        className="flex-1 py-2 rounded-xl text-sm font-bold text-white"
                        style={{ backgroundColor: accent }}>
                        Ajouter
                      </button>
                      <button onClick={() => { setAddingStep(false); setNewStep(''); setNewStepResource('') }}
                        className="px-4 py-2 rounded-xl text-sm font-bold"
                        style={{ backgroundColor: 'var(--t-item-bg)', color: 'var(--t-text-muted)' }}>
                        Annuler
                      </button>
                    </div>
                  </div>
                ) : (
                  <button onClick={() => setAddingStep(true)}
                    className="w-full py-2.5 rounded-2xl text-sm font-bold border-2 border-dashed transition-all"
                    style={{ borderColor: 'var(--t-border)', color: accent }}>
                    + Ajouter une étape
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Add cert dialog ── */}
      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-end justify-center"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)' }}
          onClick={e => { if (e.target === e.currentTarget) setShowAdd(false) }}>
          <div className="w-full max-w-sm rounded-t-3xl p-6 flex flex-col gap-4"
            style={{ backgroundColor: 'var(--t-card-bg)', borderTop: '1px solid var(--t-border-soft)' }}>
            <div className="flex justify-center">
              <div className="w-10 h-1 rounded-full" style={{ backgroundColor: 'var(--t-border)' }} />
            </div>
            <p className="text-base font-black" style={{ color: 'var(--t-text-main)' }}>Nouvelle certification</p>

            {/* Emoji picker */}
            <div className="flex gap-2 flex-wrap">
              {EMOJI_SUGGESTIONS.map(e => (
                <button key={e}
                  onClick={() => setAddForm(f => ({ ...f, emoji: e }))}
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xl transition-all"
                  style={{
                    backgroundColor: addForm.emoji === e ? accent : 'var(--t-bg-soft)',
                    outline: addForm.emoji === e ? `2px solid ${accent}` : 'none',
                  }}>
                  {e}
                </button>
              ))}
            </div>

            <input
              autoFocus
              value={addForm.name}
              onChange={e => setAddForm(f => ({ ...f, name: e.target.value }))}
              placeholder="Nom de la certification *"
              className="px-4 py-3 rounded-2xl text-sm outline-none border"
              style={{ borderColor: 'var(--t-border)', color: 'var(--t-text-main)', backgroundColor: 'var(--t-bg-soft)' }}
            />
            <input
              value={addForm.issuer}
              onChange={e => setAddForm(f => ({ ...f, issuer: e.target.value }))}
              placeholder="Organisme (ex: AWS, Coursera…)"
              className="px-4 py-3 rounded-2xl text-sm outline-none border"
              style={{ borderColor: 'var(--t-border)', color: 'var(--t-text-main)', backgroundColor: 'var(--t-bg-soft)' }}
            />
            <input
              value={addForm.targetDate}
              onChange={e => setAddForm(f => ({ ...f, targetDate: e.target.value }))}
              placeholder="Date cible (ex: Juin 2026)"
              className="px-4 py-3 rounded-2xl text-sm outline-none border"
              style={{ borderColor: 'var(--t-border)', color: 'var(--t-text-main)', backgroundColor: 'var(--t-bg-soft)' }}
            />
            <textarea
              value={addForm.description}
              onChange={e => setAddForm(f => ({ ...f, description: e.target.value }))}
              placeholder="Description / notes (optionnel)"
              rows={2}
              className="px-4 py-3 rounded-2xl text-sm outline-none border resize-none"
              style={{ borderColor: 'var(--t-border)', color: 'var(--t-text-main)', backgroundColor: 'var(--t-bg-soft)' }}
            />
            <div className="flex gap-2">
              <button onClick={handleAddCert} disabled={addLoading}
                className="flex-1 py-3 rounded-2xl text-sm font-bold text-white"
                style={{ backgroundColor: accent, opacity: addLoading ? 0.6 : 1 }}>
                {addLoading ? 'Création…' : 'Créer'}
              </button>
              <button onClick={() => setShowAdd(false)}
                className="px-5 py-3 rounded-2xl text-sm font-bold"
                style={{ backgroundColor: 'var(--t-item-bg)', color: 'var(--t-text-muted)' }}>
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
