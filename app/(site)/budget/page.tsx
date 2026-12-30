'use client'

import { useEffect, useRef, useState } from 'react'
import { useLang } from '@/lib/lang'
import PrivateGate from '@/components/PrivateGate'

type MonthData = { income: string; bonus?: string; extra?: string; amounts: Record<string, string> }
type Data = {
  incomeDefault: string
  fixed: Record<string, string>
  months: Record<string, MonthData>
  balances: Record<string, string>
  balanceDates: Record<string, string>
  caps: Record<string, string>
  overdraft?: string // how far below 0 the account may go (authorised overdraft)
}

const CATS = [
  { key: 'mortgage',    emoji: '🏡', fr: 'Crédit immobilier',   en: 'Mortgage' },
  { key: 'loan',        emoji: '💳', fr: 'Crédit consommation', en: 'Consumer loan' },
  { key: 'electricity', emoji: '⚡', fr: 'Électricité',         en: 'Electricity' },
  { key: 'water',       emoji: '💧', fr: 'Eau',                 en: 'Water' },
  { key: 'wifi',        emoji: '📶', fr: 'Wifi',                en: 'Internet' },
  { key: 'fuel',        emoji: '⛽', fr: 'Carburant',           en: 'Fuel' },
  { key: 'recharge',    emoji: '📱', fr: 'Recharge IAM',        en: 'Phone top-up (IAM)' },
  { key: 'groceries',   emoji: '🛒', fr: 'Courses',             en: 'Groceries' },
  { key: 'eatout',      emoji: '🍔', fr: 'Manger dehors',       en: 'Eating out' },
  { key: 'netflix',     emoji: '🎬', fr: 'Netflix',             en: 'Netflix' },
  { key: 'spotify',     emoji: '🎵', fr: 'Spotify',             en: 'Spotify' },
  { key: 'twitch',      emoji: '🟣', fr: 'Abonnement Twitch',   en: 'Twitch subscription' },
  { key: 'claude',      emoji: '🤖', fr: 'Claude AI',           en: 'Claude AI' },
  { key: 'jawaz',       emoji: '🛣️', fr: 'Jawaz (péage)',       en: 'Jawaz (toll)' },
  { key: 'atm',         emoji: '🏧', fr: 'GAB (retrait)',       en: 'ATM (cash)' },
  { key: 'house',       emoji: '🏠', fr: 'Achat maison',        en: 'House purchase' },
  { key: 'glovo',       emoji: '🛵', fr: 'Abonnement Glovo',    en: 'Glovo subscription' },
  { key: 'other',       emoji: '📦', fr: 'Autres',              en: 'Other' },
]

const DEFAULT: Data = {
  incomeDefault: '17491.76',
  fixed: { mortgage: '6955.47', loan: '1813.36', wifi: '449', spotify: '50', netflix: '45', twitch: '50', claude: '250', glovo: '20' },
  months: {},
  balances: {},
  balanceDates: {},
  caps: {},
  overdraft: '14801',
}

const STORAGE_KEY = 'budget_v2'
const START_MONTH = '2027-01' // the tracker starts in January 2027; earlier months are dropped
const round2 = (n: number) => String(Math.round(n * 100) / 100)
const num = (s?: string) => { const n = parseFloat((s ?? '').replace(',', '.')); return isNaN(n) ? 0 : n }
const money = (n: number) => n.toLocaleString('fr-FR', { maximumFractionDigits: 2 })
const monthKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
const shiftKey = (key: string, delta: number) => { const [y, m] = key.split('-').map(Number); return monthKey(new Date(y, m - 1 + delta, 1)) }

export default function BudgetPage() {
  const { lang } = useLang()
  return (
    <PrivateGate emoji="💰" title={lang === 'fr' ? 'Suivi du budget' : 'Budget Tracker'}>
      {lock => <BudgetContent onLock={lock} />}
    </PrivateGate>
  )
}

function BudgetContent({ onLock }: { onLock: () => void }) {
  const { lang } = useLang()
  const fr = lang === 'fr'
  const today = monthKey(new Date())
  const currentMonth = today < START_MONTH ? START_MONTH : today
  const [data, setData] = useState<Data>(DEFAULT)
  const [loaded, setLoaded] = useState(false)
  const [month, setMonth] = useState(currentMonth)
  const [ops, setOps] = useState<Record<string, string>>({})
  const [balDraft, setBalDraft] = useState<string | null>(null)
  // Only the current month can be edited; the balances and other months need the 🔓 button.
  const [unlocked, setUnlocked] = useState(false)
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const [loadError, setLoadError] = useState(false)

  // Saving starts only once the saved budget has really been read: if the database can't be reached
  // (it may be waking up), we retry and never overwrite the saved budget with the defaults.
  useEffect(() => {
    let cancelled = false
    const load = async (attempt: number): Promise<void> => {
      try {
        const res = await fetch(`/api/preferences?keys=${STORAGE_KEY}`)
        if (!res.ok) throw new Error(String(res.status))
        const r = await res.json()
        if (cancelled) return
        if (r[STORAGE_KEY]) {
          const d: Data = { ...DEFAULT, ...JSON.parse(r[STORAGE_KEY]) }
          const keep = <T,>(o: Record<string, T> = {}) => Object.fromEntries(Object.entries(o).filter(([k]) => k >= START_MONTH))
          setData({ ...d, months: keep(d.months), balances: keep(d.balances), balanceDates: keep(d.balanceDates) })
        }
        setLoadError(false)
        setLoaded(true)
      } catch {
        if (cancelled) return
        if (attempt < 4) { await new Promise(r => setTimeout(r, 1500 * (attempt + 1))); return load(attempt + 1) }
        setLoadError(true)
      }
    }
    load(0)
    return () => { cancelled = true }
  }, [])

  useEffect(() => { setBalDraft(null); setUnlocked(false) }, [month])

  // From the current month on, a month starts with the fixed amounts and the usual salary.
  useEffect(() => {
    if (!loaded || month < currentMonth || data.months[month]) return
    setData(d => ({ ...d, months: { ...d.months, [month]: { income: d.incomeDefault, amounts: { ...d.fixed } } } }))
  }, [loaded, month, currentMonth, data.months])

  useEffect(() => {
    if (!loaded) return
    if (saveTimer.current) clearTimeout(saveTimer.current)
    saveTimer.current = setTimeout(() => {
      fetch('/api/preferences', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: STORAGE_KEY, value: JSON.stringify(data) }),
      }).catch(() => {})
    }, 600)
  }, [data, loaded])

  const mdata = data.months[month]
  const amounts = mdata?.amounts ?? {}
  const spent = CATS.reduce((s, c) => s + num(amounts[c.key]), 0)
  const income = num(mdata?.income) + num(mdata?.bonus) + num(mdata?.extra) // salary + bonus + side income of this month
  const left = income - spent
  const saveRate = income > 0 ? Math.round((left / income) * 100) : 0

  const setAmount = (cat: string, v: string, propagate: boolean) =>
    setData(d => {
      const m = d.months[month] ?? { income: d.incomeDefault, amounts: {} }
      const next = { ...m.amounts }
      if (v === '') delete next[cat]; else next[cat] = v
      const fixed = propagate && cat in d.fixed && month >= currentMonth && v !== '' ? { ...d.fixed, [cat]: v } : d.fixed
      return { ...d, fixed, months: { ...d.months, [month]: { ...m, amounts: next } } }
    })

  const addOp = (cat: string) => {
    const op = num(ops[cat])
    if (!op) return
    setAmount(cat, String(Math.round((num(amounts[cat]) + op) * 100) / 100), false)
    setOps(o => ({ ...o, [cat]: '' }))
  }

  const setCap = (cat: string, v: string) =>
    setData(d => {
      const caps = { ...(d.caps ?? {}) }
      // A fixed charge's cap follows its fixed amount unless set by hand; '' = deliberately no cap.
      if (v.trim() === '' && !(cat in d.fixed)) delete caps[cat]; else caps[cat] = v
      return { ...d, caps }
    })

  const setBonus = (v: string) =>
    setData(d => {
      const m = d.months[month] ?? { income: d.incomeDefault, amounts: {} }
      return { ...d, months: { ...d.months, [month]: { ...m, bonus: v } } }
    })

  const setExtra = (v: string) =>
    setData(d => {
      const m = d.months[month] ?? { income: d.incomeDefault, amounts: {} }
      return { ...d, months: { ...d.months, [month]: { ...m, extra: v } } }
    })

  const addExtra = () => {
    const op = num(ops.__extra)
    if (!op) return
    setExtra(String(Math.round((num(mdata?.extra) + op) * 100) / 100))
    setOps(o => ({ ...o, __extra: '' }))
  }

  const setIncome = (v: string) =>
    setData(d => {
      const m = d.months[month] ?? { income: '', amounts: {} }
      return { ...d, incomeDefault: month >= currentMonth ? v : d.incomeDefault, months: { ...d.months, [month]: { ...m, income: v } } }
    })

  const togglePin = (cat: string) =>
    setData(d => {
      const fixed = { ...d.fixed }
      if (cat in fixed) delete fixed[cat]
      else if (amounts[cat]) fixed[cat] = amounts[cat]
      return { ...d, fixed }
    })

  const commitBal = () => {
    const v = balDraft ?? balEff
    if (v === undefined) return
    setData(d => {
      const balances = { ...d.balances }
      const balanceDates = { ...d.balanceDates }
      if (v.trim() === '') { delete balances[month]; delete balanceDates[month] }
      // What you type is what the account shows now; the expenses already typed in this month are added
      // back, since the account balance shown always takes them off.
      else { balances[month] = round2(num(v) + variableOf(month)); balanceDates[month] = new Date().toISOString() }
      return { ...d, balances, balanceDates }
    })
    setBalDraft(null)
  }

  const dateLabel = (iso?: string) =>
    iso ? new Date(iso).toLocaleString(fr ? 'fr-FR' : 'en-US', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : null

  // The balance you save already has the month's fixed charges (📌) taken off.
  // Non-fixed expenses typed in below come on top of it.
  const variableOf = (k: string) => {
    const a = data.months[k]?.amounts ?? {}
    return CATS.filter(c => !(c.key in data.fixed)).reduce((s, c) => s + num(a[c.key]), 0)
  }
  const fixedOf = (k: string) => {
    const a = data.months[k]?.amounts ?? {}
    return CATS.filter(c => c.key in data.fixed).reduce((s, c) => s + num(a[c.key]), 0)
  }

  const prevKey = shiftKey(month, -1)
  // Saved balances hold the account with the month's fixed charges taken off; the account shown also
  // takes off the non-fixed expenses typed in for that month (a 32.50 water bill: -6700 → -6732.50).
  const shownOf = (k: string) => data.balances[k] !== undefined ? round2(num(data.balances[k]) - variableOf(k)) : undefined
  const balNow = data.balances[month]
  const balPrev = shownOf(prevKey)
  // Month not saved yet: what last month ended on + salary − this month's fixed charges − its expenses.
  const balAuto = balNow === undefined && balPrev !== undefined && mdata
    ? round2(num(balPrev) + income - fixedOf(month) - variableOf(month)) : undefined
  const balEff = balNow !== undefined ? shownOf(month) : balAuto
  const balDirty = balDraft !== null && balDraft !== (balEff ?? '')
  const diff = balEff !== undefined && balPrev !== undefined ? num(balEff) - num(balPrev) : null
  const diffPct = diff !== null && num(balPrev) ? (diff / Math.abs(num(balPrev))) * 100 : null
  const overdraft = num(data.overdraft)
  // What can still be spent until next month: balance + overdraft − this month's non-fixed expenses.
  // How far the account can still go: down to -overdraft.
  const available = balEff !== undefined ? num(balEff) + overdraft : null
  const history = Array.from({ length: 6 }, (_, i) => shiftKey(month, i - 5)).filter(k => k >= START_MONTH).map(k => ({ k, v: k === month ? balEff : shownOf(k) }))
  const histMax = Math.max(1, ...history.map(h => Math.abs(num(h.v))))
  const monthName = (k: string, opt: Intl.DateTimeFormatOptions) => new Date(k + '-01T12:00:00').toLocaleDateString(fr ? 'fr-FR' : 'en-US', opt)
  const monthLabel = monthName(month, { month: 'long', year: 'numeric' })

  const canEdit = month === currentMonth || unlocked
  const card: React.CSSProperties = { background: 'var(--t-card-bg)', border: '1px solid var(--t-border)', borderRadius: 16, padding: 16 }
  const input: React.CSSProperties = { background: 'var(--t-input-bg)', color: 'var(--t-text-main)', border: '1px solid var(--t-border)', borderRadius: 12, padding: '10px 12px', fontSize: 16, minHeight: 44, width: '100%', outline: 'none' }
  const label: React.CSSProperties = { fontSize: 12, color: 'var(--t-text-soft)', marginBottom: 4, display: 'block' }

  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <h1 className="text-xl font-bold" style={{ color: 'var(--t-text-main)' }}>💰 {fr ? 'Suivi du budget' : 'Budget Tracker'}</h1>
        <div className="flex items-center gap-1">
          <button onClick={() => setMonth(shiftKey(month, -1))} disabled={month <= START_MONTH} className="w-11 h-11 rounded-xl"
            style={{ background: 'var(--t-item-bg)', color: 'var(--t-text-main)', opacity: month <= START_MONTH ? 0.3 : 1 }} aria-label="prev">‹</button>
          <span className="text-sm font-semibold capitalize text-center" style={{ color: 'var(--t-text-main)', minWidth: 110 }}>{monthLabel}</span>
          <button onClick={() => setMonth(shiftKey(month, 1))} className="w-11 h-11 rounded-xl" style={{ background: 'var(--t-item-bg)', color: 'var(--t-text-main)' }} aria-label="next">›</button>
          <button onClick={() => setUnlocked(u => !u)} className="w-11 h-11 rounded-xl ml-1" aria-label="unlock"
            title={unlocked ? (fr ? 'Reverrouiller la modification' : 'Lock editing again') : (fr ? 'Déverrouiller pour modifier' : 'Unlock to edit')}
            style={{ background: unlocked ? 'rgba(245,158,11,0.18)' : 'var(--t-item-bg)', color: 'var(--t-text-main)', border: unlocked ? '1px solid #f59e0b' : '1px solid transparent' }}>
            {unlocked ? '🔓' : '🔏'}
          </button>
          <button onClick={onLock} className="w-11 h-11 rounded-xl ml-1" style={{ background: 'var(--t-item-bg)', color: 'var(--t-text-main)' }} aria-label="lock" title={fr ? 'Verrouiller' : 'Lock'}>🔒</button>
        </div>
      </div>

      {!loaded && (
        <div className="rounded-xl p-3 text-sm" style={{ background: loadError ? 'rgba(239,68,68,0.12)' : 'var(--t-item-bg)', color: loadError ? '#ef4444' : 'var(--t-text-soft)' }}>
          {loadError
            ? (fr ? '⚠️ Impossible de charger ton budget. Rien ne sera sauvegardé : recharge la page.' : '⚠️ Could not load your budget. Nothing will be saved: reload the page.')
            : (fr ? '⏳ Chargement de ton budget…' : '⏳ Loading your budget…')}
        </div>
      )}

      {/* Account */}
      <div style={card}>
        <div className="font-semibold mb-3" style={{ color: 'var(--t-text-main)' }}>🏦 {fr ? 'Mon compte' : 'My account'}</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          <div>
            <span style={label}>{fr ? `Compte actuel (${monthLabel})` : `Current balance (${monthLabel})`}</span>
            {unlocked ? (
              <input inputMode="decimal" value={balDraft ?? balEff ?? ''} placeholder="0" onChange={e => setBalDraft(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && commitBal()} style={input} />
            ) : (
              <div className="text-xl font-bold" style={{ color: balEff === undefined ? 'var(--t-text-soft)' : num(balEff) >= 0 ? 'var(--t-text-main)' : '#ef4444', minHeight: 44, display: 'flex', alignItems: 'center' }}>
                {balEff === undefined ? '—' : money(num(balEff))}
              </div>
            )}
            {unlocked && <button onClick={commitBal} disabled={balDraft === null && balEff === undefined} className="w-full mt-2 rounded-xl text-sm font-bold"
              style={{ background: 'var(--t-primary)', color: '#fff', minHeight: 44, opacity: balDraft === null && balEff === undefined ? 0.4 : 1 }}>
              💾 {fr ? 'Sauvegarder la balance' : 'Save balance'}
            </button>}
            <div className="text-[11px] mt-1" style={{ color: balDirty ? '#f59e0b' : 'var(--t-text-soft)', minHeight: 16 }}>
              {balDirty
                ? (fr ? '⚠️ Non sauvegardé' : '⚠️ Not saved')
                : balAuto !== undefined ? (fr ? '🧮 Calculé : fin du mois dernier + salaire − charges fixes − dépenses' : '🧮 Calculated: end of last month + salary − fixed charges − expenses')
                : data.balanceDates[month] ? `✓ ${fr ? 'Sauvegardé le' : 'Saved on'} ${dateLabel(data.balanceDates[month])}` : ''}
            </div>
          </div>
          <div>
            <span style={label}>{fr ? 'Fin du mois dernier' : 'End of last month'}</span>
            <div className="text-xl font-bold" style={{ color: balPrev === undefined ? 'var(--t-text-soft)' : num(balPrev) >= 0 ? 'var(--t-text-main)' : '#ef4444', minHeight: 44, display: 'flex', alignItems: 'center' }}>
              {balPrev === undefined ? '—' : money(num(balPrev))}
            </div>
          </div>
          <div>
            <span style={label}>{fr ? 'Évolution' : 'Change'}</span>
            <div className="text-xl font-bold" style={{ color: diff === null ? 'var(--t-text-soft)' : diff >= 0 ? 'var(--t-text-accent)' : '#ef4444', minHeight: 44, display: 'flex', alignItems: 'center' }}>
              {diff === null ? '—' : `${diff >= 0 ? '▲ +' : '▼ '}${money(diff)}${diffPct !== null ? ` (${diffPct >= 0 ? '+' : ''}${diffPct.toFixed(1)}%)` : ''}`}
            </div>
          </div>
          <div>
            <span style={label}>{fr ? 'Disponible jusqu’au mois prochain' : 'Available until next month'}</span>
            <div className="text-xl font-bold" style={{ color: available === null ? 'var(--t-text-soft)' : available >= 0 ? 'var(--t-text-accent)' : '#ef4444', minHeight: 44, display: 'flex', alignItems: 'center' }}>
              {available === null ? '—' : money(available)}
            </div>
            <div className="text-sm font-bold" style={{ color: '#ef4444' }}>−{money(overdraft)}</div>
          </div>
        </div>
        <div className="mt-4 flex items-end gap-2" style={{ height: 88 }}>
          {history.map(h => {
            const v = h.v !== undefined ? num(h.v) : undefined
            return (
              <div key={h.k} className="flex-1 flex flex-col items-center justify-end gap-1" style={{ height: '100%' }}>
                <span className="text-[10px]" style={{ color: 'var(--t-text-soft)' }}>{v !== undefined ? money(v) : ''}</span>
                <div style={{ width: '100%', height: v !== undefined ? `${Math.max(4, (Math.abs(v) / histMax) * 48)}px` : 4, background: v === undefined ? 'var(--t-item-bg)' : v >= 0 ? 'var(--t-primary)' : '#ef4444', borderRadius: 4 }} />
                <span className="text-[10px] capitalize" style={{ color: 'var(--t-text-muted)' }}>{monthName(h.k, { month: 'short' })}</span>
              </div>
            )
          })}
        </div>
      </div>

      {!canEdit && (
        <div className="rounded-xl p-3 text-sm" style={{ background: 'var(--t-item-bg)', color: 'var(--t-text-soft)' }}>
          🔏 {fr ? `${monthLabel} est verrouillé. Touche 🔏 en haut pour le modifier.` : `${monthLabel} is locked. Tap 🔏 at the top to edit it.`}
        </div>
      )}

      <fieldset disabled={!canEdit} className="flex flex-col gap-4" style={{ border: 0, margin: 0, padding: 0, minWidth: 0, opacity: canEdit ? 1 : 0.75 }}>
      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        <div style={card}>
          <span style={label}>{fr ? 'Salaire' : 'Salary'}</span>
          <input inputMode="decimal" value={mdata?.income ?? ''} placeholder="0" onChange={e => setIncome(e.target.value)} style={input} />
        </div>
        <div style={card}>
          <span style={label}>🎁 {fr ? 'Prime (ce mois)' : 'Bonus (this month)'}</span>
          <input inputMode="decimal" value={mdata?.bonus ?? ''} placeholder="0" onChange={e => setBonus(e.target.value)} style={input} />
        </div>
        <div style={card}>
          <span style={label}>💸 {fr ? 'Autres revenus (hors travail)' : 'Other income (outside work)'}</span>
          <input inputMode="decimal" value={mdata?.extra ?? ''} placeholder="0" onChange={e => setExtra(e.target.value)} style={input} />
          <div className="flex items-center gap-2 mt-2">
            <input inputMode="decimal" value={ops.__extra ?? ''} placeholder={fr ? '+ gain' : '+ gain'}
              onChange={e => setOps(o => ({ ...o, __extra: e.target.value }))} onKeyDown={e => e.key === 'Enter' && addExtra()}
              style={{ ...input, flex: 1, minWidth: 0 }} />
            <button onClick={addExtra} className="rounded-xl font-bold px-3" style={{ background: 'var(--t-primary)', color: '#fff', minHeight: 44 }}>{fr ? 'Valider' : 'Add'}</button>
          </div>
        </div>
        <div style={card}>
          <span style={label}>{fr ? 'Dépensé' : 'Spent'}</span>
          <div className="text-xl font-bold" style={{ color: '#ef4444' }}>{money(spent)}</div>
        </div>
        <div style={card}>
          <span style={label}>{fr ? 'Reste' : 'Left'}</span>
          <div className="text-xl font-bold" style={{ color: left >= 0 ? 'var(--t-text-accent)' : '#ef4444' }}>{money(left)}</div>
        </div>
        <div style={card}>
          <span style={label}>{fr ? "Taux d'épargne" : 'Savings rate'}</span>
          <div className="text-xl font-bold" style={{ color: saveRate >= 20 ? 'var(--t-text-accent)' : saveRate >= 0 ? '#f59e0b' : '#ef4444' }}>{saveRate}%</div>
        </div>
      </div>

      {/* Expenses */}
      <div style={card}>
        <div className="font-semibold" style={{ color: 'var(--t-text-main)' }}>🧾 {fr ? 'Dépenses du mois' : "This month's expenses"}</div>
        <div className="text-xs mb-3" style={{ color: 'var(--t-text-soft)' }}>
          {fr
            ? '📌 = montant fixe ajouté automatiquement chaque mois. Modifie le total directement, ou tape une opération puis Valider : elle s’ajoute au total.'
            : '📌 = fixed amount added automatically every month. Edit the total directly, or type an operation then Add: it is added to the total.'}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {CATS.map(c => {
            const total = num(amounts[c.key])
            const pct = income > 0 ? (total / income) * 100 : 0
            const pinned = c.key in data.fixed
            const capStr = data.caps?.[c.key] ?? (pinned ? data.fixed[c.key] : undefined)
            const cap = num(capStr)
            const capPct = cap > 0 ? (total / cap) * 100 : 0
            const capColor = capPct > 100 ? '#ef4444' : capPct >= 80 ? '#f59e0b' : '#22c55e'
            return (
              <div key={c.key} className="rounded-xl p-3" style={{ background: 'var(--t-item-bg)' }}>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold" style={{ color: 'var(--t-text-main)' }}>{c.emoji} {fr ? c.fr : c.en}</span>
                  <div className="flex items-center gap-1">
                    <button onClick={() => togglePin(c.key)} className="w-9 h-9 rounded-lg text-base" aria-label="fixed"
                      title={fr ? 'Montant fixe chaque mois' : 'Fixed every month'} style={{ opacity: pinned ? 1 : 0.3, background: 'transparent' }}>📌</button>
                    <input inputMode="decimal" value={amounts[c.key] ?? ''} placeholder="0" onChange={e => setAmount(c.key, e.target.value, true)}
                      style={{ ...input, width: 120, textAlign: 'right', fontWeight: 700 }} />
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <input inputMode="decimal" value={ops[c.key] ?? ''} placeholder={fr ? '+ opération' : '+ operation'}
                    onChange={e => setOps(o => ({ ...o, [c.key]: e.target.value }))} onKeyDown={e => e.key === 'Enter' && addOp(c.key)}
                    style={{ ...input, flex: 1, minWidth: 0 }} />
                  <button onClick={() => addOp(c.key)} className="rounded-xl font-bold px-4" style={{ background: 'var(--t-primary)', color: '#fff', minHeight: 44 }}>
                    {fr ? 'Valider' : 'Add'}
                  </button>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs" style={{ color: 'var(--t-text-soft)' }}>🎯 {fr ? 'Plafond' : 'Cap'}</span>
                  <input inputMode="decimal" value={capStr ?? ''} placeholder={fr ? 'aucun' : 'none'} onChange={e => setCap(c.key, e.target.value)}
                    style={{ ...input, flex: 1, minWidth: 0, textAlign: 'right' }} />
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex-1" style={{ height: 6, background: 'var(--t-card-bg)', borderRadius: 3, overflow: 'hidden' }}>
                    <div style={{ width: `${Math.min(100, cap > 0 ? capPct : pct)}%`, height: '100%', background: cap > 0 ? capColor : pct > 40 ? '#ef4444' : pct > 20 ? '#f59e0b' : '#22c55e', transition: 'width 0.3s' }} />
                  </div>
                  <span className="text-[11px]" style={{ color: cap > 0 && capPct > 100 ? '#ef4444' : 'var(--t-text-soft)', minWidth: 74, textAlign: 'right' }}>
                    {cap > 0
                      ? (total > cap
                        ? `${fr ? 'dépassé de' : 'over by'} ${money(total - cap)}`
                        : `${fr ? 'reste' : 'left'} ${money(cap - total)}`)
                      : `${pct.toFixed(1)}% ${fr ? 'du salaire' : 'of salary'}`}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
      </fieldset>
    </div>
  )
}
