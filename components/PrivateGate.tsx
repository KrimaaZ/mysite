'use client'

import { useEffect, useRef, useState } from 'react'

const DOT_POS = Array.from({ length: 9 }, (_, i) => ({ x: (i % 3) * 60 + 30, y: Math.floor(i / 3) * 60 + 30 }))
const M_PATTERN = [0, 6, 4, 2, 8]
const FACE_ID_KEY = 'vault-faceid-cred'
const TOKEN_KEY = 'vault-token'

export default function PrivateGate({ title, emoji, children }: {
  title: string
  emoji: string
  children: (lock: () => void) => React.ReactNode
}) {
  const [checked, setChecked] = useState(false)
  const [unlocked, setUnlocked] = useState(false)

  const [loginForm, setLoginForm] = useState({ login: '', password: '' })
  const [loginError, setLoginError] = useState('')
  const [loginLoading, setLoginLoading] = useState(false)
  const [authMethod, setAuthMethod] = useState<'password' | 'pattern' | 'faceid'>('password')

  const [patternDots, setPatternDots] = useState<number[]>([])
  const patternDotsRef = useRef<number[]>([])
  const patternDrawingRef = useRef(false)
  const [patternError, setPatternError] = useState(false)
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number } | null>(null)
  const svgRef = useRef<SVGSVGElement>(null)

  const [faceIdError, setFaceIdError] = useState('')
  const [faceIdLoading, setFaceIdLoading] = useState(false)
  const [faceIdAvailable, setFaceIdAvailable] = useState(false)
  const [faceIdCred, setFaceIdCred] = useState<string | null>(null)

  useEffect(() => {
    if (sessionStorage.getItem(TOKEN_KEY)) setUnlocked(true)
    if (typeof window !== 'undefined' && window.PublicKeyCredential) {
      PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable().then(setFaceIdAvailable).catch(() => {})
    }
    setFaceIdCred(localStorage.getItem(FACE_ID_KEY))
    setChecked(true)
  }, [])

  const doUnlock = () => {
    sessionStorage.setItem(TOKEN_KEY, 'vault-session-ok')
    setUnlocked(true)
  }
  const lock = () => {
    sessionStorage.removeItem(TOKEN_KEY)
    setUnlocked(false)
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoginLoading(true); setLoginError('')
    const res = await fetch('/api/vault/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(loginForm),
    })
    setLoginLoading(false)
    if (res.ok) doUnlock(); else setLoginError('Identifiants incorrects')
  }

  const getSvgCoords = (cx: number, cy: number) => {
    if (!svgRef.current) return null
    const r = svgRef.current.getBoundingClientRect()
    return { x: ((cx - r.left) / r.width) * 180, y: ((cy - r.top) / r.height) * 180 }
  }
  const getDotAt = (x: number, y: number) => DOT_POS.findIndex(d => Math.hypot(x - d.x, y - d.y) < 22)

  const startPattern = (cx: number, cy: number) => {
    const pt = getSvgCoords(cx, cy)
    if (!pt) return
    const dot = getDotAt(pt.x, pt.y)
    if (dot === -1) return
    patternDrawingRef.current = true
    patternDotsRef.current = [dot]
    setPatternDots([dot]); setPatternError(false); setCursorPos(pt)
  }
  const movePattern = (cx: number, cy: number) => {
    if (!patternDrawingRef.current) return
    const pt = getSvgCoords(cx, cy)
    if (!pt) return
    setCursorPos(pt)
    const dot = getDotAt(pt.x, pt.y)
    if (dot !== -1 && !patternDotsRef.current.includes(dot)) {
      patternDotsRef.current = [...patternDotsRef.current, dot]
      setPatternDots([...patternDotsRef.current])
    }
  }
  const endPattern = () => {
    if (!patternDrawingRef.current) return
    patternDrawingRef.current = false
    setCursorPos(null)
    const dots = patternDotsRef.current
    patternDotsRef.current = []
    if (dots.length === M_PATTERN.length && dots.every((d, i) => d === M_PATTERN[i])) {
      doUnlock()
    } else if (dots.length > 0) {
      setPatternError(true)
      setTimeout(() => { setPatternDots([]); setPatternError(false) }, 800)
    } else {
      setPatternDots([])
    }
  }

  const handleFaceId = async () => {
    setFaceIdLoading(true); setFaceIdError('')
    try {
      const rpId = window.location.hostname
      const challenge = crypto.getRandomValues(new Uint8Array(32))
      if (!faceIdCred) {
        const cred = await navigator.credentials.create({
          publicKey: {
            challenge,
            rp: { name: 'Vault', id: rpId },
            user: { id: new Uint8Array([1]), name: 'vault', displayName: 'Vault' },
            pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }],
            authenticatorSelection: { authenticatorAttachment: 'platform', userVerification: 'required' },
            timeout: 60000,
          },
        }) as PublicKeyCredential | null
        if (!cred) throw new Error('Annulé')
        const credId = btoa(String.fromCharCode(...new Uint8Array(cred.rawId)))
        localStorage.setItem(FACE_ID_KEY, credId)
        setFaceIdCred(credId)
        doUnlock()
      } else {
        const credIdBytes = new Uint8Array(atob(faceIdCred).split('').map(c => c.charCodeAt(0)))
        const ok = await navigator.credentials.get({
          publicKey: {
            challenge, rpId, userVerification: 'required',
            allowCredentials: [{ type: 'public-key', id: credIdBytes, transports: ['internal'] }],
            timeout: 60000,
          },
        })
        if (!ok) throw new Error('Échec biométrique')
        doUnlock()
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Erreur'
      if (!/cancel|Cancel|user/i.test(msg)) setFaceIdError(msg)
    } finally {
      setFaceIdLoading(false)
    }
  }

  if (!checked) return null
  if (unlocked) return <>{children(lock)}</>

  const accent = 'var(--t-primary)'
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-3xl p-8 border" style={{ backgroundColor: 'var(--t-card-bg)', borderColor: 'var(--t-border-soft)' }}>
        <div className="text-center mb-6">
          <div className="text-4xl mb-3">{emoji}</div>
          <h1 className="text-xl font-black" style={{ color: 'var(--t-text-main)' }}>{title}</h1>
        </div>

        <div className="flex gap-1 p-1 rounded-2xl mb-6" style={{ backgroundColor: 'var(--t-bg-soft)' }}>
          {[
            { key: 'password', label: '🔒 Mot de passe' },
            { key: 'pattern', label: '✳️ Schéma' },
            ...(faceIdAvailable ? [{ key: 'faceid', label: '👁 Face ID' }] : []),
          ].map(tab => (
            <button key={tab.key}
              onClick={() => { setAuthMethod(tab.key as 'password' | 'pattern' | 'faceid'); setPatternDots([]); setPatternError(false) }}
              style={{
                flex: 1, padding: '8px 2px', borderRadius: 12, fontSize: 11, fontWeight: 700, border: 'none', cursor: 'pointer', minHeight: 36,
                background: authMethod === tab.key ? accent : 'transparent',
                color: authMethod === tab.key ? '#fff' : 'var(--t-text-muted)',
              }}>
              {tab.label}
            </button>
          ))}
        </div>

        {authMethod === 'password' && (
          <form onSubmit={handleLogin} className="flex flex-col gap-3">
            <input type="text" placeholder="Login" value={loginForm.login} autoFocus
              onChange={e => setLoginForm(f => ({ ...f, login: e.target.value }))}
              className="px-4 py-3 rounded-2xl text-base outline-none border"
              style={{ borderColor: 'var(--t-border)', color: 'var(--t-text-main)', backgroundColor: 'var(--t-bg-soft)' }} />
            <input type="password" placeholder="Mot de passe" value={loginForm.password}
              onChange={e => setLoginForm(f => ({ ...f, password: e.target.value }))}
              className="px-4 py-3 rounded-2xl text-base outline-none border"
              style={{ borderColor: 'var(--t-border)', color: 'var(--t-text-main)', backgroundColor: 'var(--t-bg-soft)' }} />
            {loginError && <p className="text-xs text-center" style={{ color: '#dc2626' }}>{loginError}</p>}
            <button type="submit" disabled={loginLoading} className="py-3 rounded-2xl text-sm font-bold text-white mt-1"
              style={{ backgroundColor: accent, opacity: loginLoading ? 0.6 : 1, minHeight: 44 }}>
              {loginLoading ? 'Vérification…' : 'Entrer'}
            </button>
          </form>
        )}

        {authMethod === 'pattern' && (
          <div className="flex flex-col items-center gap-3">
            <p className="text-xs" style={{ color: 'var(--t-text-muted)' }}>
              Tracez la lettre <strong style={{ color: 'var(--t-text-main)' }}>M</strong>
            </p>
            <div style={{ touchAction: 'none', userSelect: 'none' }}>
              <svg ref={svgRef} viewBox="0 0 180 180" width={192} height={192} style={{ display: 'block', cursor: 'crosshair' }}
                onMouseDown={e => startPattern(e.clientX, e.clientY)}
                onMouseMove={e => movePattern(e.clientX, e.clientY)}
                onMouseUp={endPattern} onMouseLeave={endPattern}
                onTouchStart={e => { e.preventDefault(); startPattern(e.touches[0].clientX, e.touches[0].clientY) }}
                onTouchMove={e => { e.preventDefault(); movePattern(e.touches[0].clientX, e.touches[0].clientY) }}
                onTouchEnd={endPattern}>
                <rect width={180} height={180} rx={20} fill="var(--t-bg-soft)" />
                {patternDots.slice(0, -1).map((dot, i) => {
                  const a = DOT_POS[dot], b = DOT_POS[patternDots[i + 1]]
                  return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={patternError ? '#dc2626' : accent} strokeWidth={3} strokeLinecap="round" strokeOpacity={0.75} />
                })}
                {patternDrawingRef.current && cursorPos && patternDots.length > 0 && (
                  <line x1={DOT_POS[patternDots[patternDots.length - 1]].x} y1={DOT_POS[patternDots[patternDots.length - 1]].y}
                    x2={cursorPos.x} y2={cursorPos.y} stroke={accent} strokeWidth={2} strokeOpacity={0.4} strokeDasharray="4 3" />
                )}
                {DOT_POS.map((pos, i) => {
                  const active = patternDots.includes(i)
                  const col = patternError ? '#dc2626' : accent
                  return (
                    <g key={i}>
                      <circle cx={pos.x} cy={pos.y} r={22} fill="transparent" />
                      {active && <circle cx={pos.x} cy={pos.y} r={18} fill="none" stroke={col} strokeWidth={1.5} strokeOpacity={0.35} />}
                      <circle cx={pos.x} cy={pos.y} r={active ? 10 : 6} fill={active ? col : 'var(--t-border)'} />
                    </g>
                  )
                })}
              </svg>
            </div>
            {patternError && <p className="text-xs" style={{ color: '#dc2626' }}>Schéma incorrect</p>}
          </div>
        )}

        {authMethod === 'faceid' && (
          <div className="flex flex-col items-center gap-5">
            <div className="w-24 h-24 rounded-3xl flex items-center justify-center" style={{ backgroundColor: 'var(--t-bg-soft)', fontSize: 48 }}>👁</div>
            <p className="text-sm font-semibold text-center" style={{ color: 'var(--t-text-main)' }}>
              {faceIdCred ? 'Déverrouiller avec Face ID' : 'Configurer Face ID'}
            </p>
            {faceIdError && <p className="text-xs" style={{ color: '#dc2626' }}>{faceIdError}</p>}
            <button onClick={handleFaceId} disabled={faceIdLoading} className="w-full py-3 rounded-2xl text-sm font-bold text-white"
              style={{ backgroundColor: accent, opacity: faceIdLoading ? 0.6 : 1, minHeight: 44 }}>
              {faceIdLoading ? 'Vérification…' : faceIdCred ? 'Déverrouiller' : 'Configurer'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
