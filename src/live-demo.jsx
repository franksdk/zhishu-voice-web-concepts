import React, { useEffect, useRef, useState } from 'react'
import { useLocaleText } from './i18n'

// Public homepage voice demo (2026-12-11). Six whitelisted demo agents
// (server-side whitelist in api.voice_trial.PUBLIC_DEMO_AGENTS - this
// list must match it), no sign-up: click a card, allow the microphone,
// talk. The player core below is the console trial player
// (services/web/static/app.js) adapted to React state - same gesture
// AudioContext unlock (#217), same bounded playback pump, interrupt
// flush and transcript hold (#218), same silence-advance behaviour
// from the shared realtime session (#219).

const DEMO_AGENTS = [
  { id: 'kehuyanshi_zh_collection_rt_v4', name: 'Anna · Finance collections', scene: 'Chinese · payment reminder', hint: 'Stay silent for 5 seconds — she moves to the next point on her own.', try: 'Try: ask her for a later payment date, then go silent.' },
  { id: 'kehuyanshi_zh_gaming_rt_v3', name: 'Xiaolin · Game invites', scene: 'Chinese · new-player offer', hint: 'Interrupt her mid-sentence. She picks up where you left off.', try: 'Try: ask how long a withdrawal takes.' },
  { id: 'kehuyanshi_en_collection_rt_v3', name: 'Emma · Finance collections', scene: 'English · payment reminder', hint: 'Ask about the deadline, then change the subject.', try: 'Try: ask what happens if you miss the deadline.', speak: 'Please speak English with her.' },
  { id: 'kehuyanshi_en_gaming_rt_v3', name: 'Mia · Game invites', scene: 'English · new-player offer', hint: 'Say nothing at all — watch her keep the conversation going.', try: 'Try: ask how the welcome bonus is claimed.', speak: 'Please speak English with her.' },
  { id: 'kehuyanshi_es_collection_rt_v2', name: 'Lucía · Finance collections', scene: 'Spanish · payment reminder', hint: 'Interrupt her and ask what happens if you pay late.', try: 'Try: ask for a payment plan in two parts.', speak: 'Please speak Spanish with her.' },
  { id: 'kehuyanshi_es_gaming_rt_v2', name: 'Valentina · Game invites', scene: 'Spanish · new-player offer', hint: 'Ask about the bonus twice. She will not repeat herself word for word.', try: 'Try: ask when the bonus reaches your account.', speak: 'Please speak Spanish with her.' },
]

function pcm16(floats, inRate) {
  const ratio = inRate / 16000
  const out = new Int16Array(Math.max(1, Math.floor(floats.length / ratio)))
  for (let i = 0; i < out.length; i++) {
    const s = Math.max(-1, Math.min(1, floats[Math.floor(i * ratio)] || 0))
    out[i] = s < 0 ? s * 0x8000 : s * 0x7fff
  }
  return out.buffer
}

function unlockAudio(ctx) {
  // Resume + schedule a 1-sample silent buffer. At least one call must
  // happen inside a user gesture, or iOS Safari leaves the context
  // suspended/interrupted and scheduled playback never sounds.
  try { ctx.resume().catch(() => {}) } catch {}
  try {
    const b = ctx.createBuffer(1, 1, ctx.sampleRate)
    const s = ctx.createBufferSource()
    s.buffer = b; s.connect(ctx.destination); s.start(0)
  } catch {}
}

export function LiveDemo() {
  const t = useLocaleText()
  const [active, setActive] = useState(-1)          // card index in session
  const [phase, setPhase] = useState('idle')        // idle|connecting|live|ended|error
  const [status, setStatus] = useState('')
  const [lines, setLines] = useState([])            // {role,text,hidden,at}
  const [elapsed, setElapsed] = useState(0)
  const [audioState, setAudioState] = useState('')
  const [showResume, setShowResume] = useState(false)
  const [micLevel, setMicLevel] = useState(0)
  const sess = useRef(null)
  const boxRef = useRef(null)

  const queueEnd = () => {
    const s = sess.current
    if (!s) return 0
    return Math.max(s.playAt || 0, s.ctx.currentTime) + (s.pendingDur || 0)
  }

  const pump = () => {
    const s = sess.current
    if (!s) return
    const ctx = s.ctx
    while (s.pending.length && (s.playAt || 0) - ctx.currentTime < 1.0) {
      const buf = s.pending.shift()
      const pcm = new Int16Array(buf)
      const audio = ctx.createBuffer(1, pcm.length, 16000)
      const ch = audio.getChannelData(0)
      for (let i = 0; i < pcm.length; i++) ch[i] = pcm[i] / 0x8000
      const src = ctx.createBufferSource()
      src.buffer = audio
      src.connect(ctx.destination)
      const at = Math.max(ctx.currentTime + 0.05, s.playAt || 0)
      src.start(at)
      s.playAt = at + audio.duration
      s.pendingDur = Math.max(0, s.pendingDur - audio.duration)
      src.onended = () => { const i = s.sources.indexOf(src); if (i >= 0) s.sources.splice(i, 1) }
      s.sources.push(src)
    }
    const now = ctx.currentTime
    setLines(prev => {
      if (!prev.some(l => l.hidden && l.at <= now + 0.05)) return prev
      return prev.map(l => (l.hidden && l.at <= now + 0.05) ? { ...l, hidden: false } : l)
    })
  }

  const play = (buf) => {
    const s = sess.current
    if (!s) return
    if (!s.frameShown) {
      s.frameShown = true
      setAudioState(s.ctx.state)
      setShowResume(s.ctx.state !== 'running')
    }
    // The provider generates far faster than real time (~13x), so the
    // pump keeps at most ~1s scheduled ahead and holds the rest
    // pending — a barge-in then has little left to flush.
    s.pending.push(buf)
    s.pendingDur += buf.byteLength / 2 / 16000
    pump()
  }

  const interrupt = () => {
    const s = sess.current
    if (!s) return
    // The user is talking over the agent: silence everything scheduled
    // or queued. The server cancels the response itself; stale audio
    // frames arrive BEFORE this control message on the same ordered
    // socket, so nothing cancelled can land after the flush.
    for (const src of s.sources) { try { src.stop() } catch {} try { src.disconnect() } catch {} }
    s.sources = []
    s.pending = []
    s.pendingDur = 0
    s.playAt = s.ctx.currentTime
    setLines(prev => prev.map(l => ({ ...l, hidden: false })))
  }

  const cleanup = () => {
    const s = sess.current
    if (!s) return
    sess.current = null
    clearInterval(s.timer)
    clearInterval(s.pumpTimer)
    clearInterval(s.meterTimer)
    setMicLevel(0)
    try { s.capNode && s.capNode.disconnect() } catch {}
    try { s.src && s.src.disconnect() } catch {}
    s.stream.getTracks().forEach(tr => tr.stop())
    try { s.ws.close() } catch {}
    s.ctx.close().catch(() => {})
    setShowResume(false)
    setAudioState('')
  }

  const fail = (msg) => { cleanup(); setPhase('error'); setStatus(msg) }

  // Analytics beacons (batch 1): same endpoint as the CTA beacon.
  // Query: api_audit_log method='WEBDEMO_CTA' (kind/agent in detail)
  // joined with voice_trial_sessions source='public' for starts,
  // completions and durations.
  const beacon = (kind, agentId, target) => {
    try {
      fetch('/v1/public/voice-demo/cta', {
        method: 'POST', keepalive: true,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind, agent: agentId || null, target: target || null, agent_id: agentId || null }),
      }).catch(() => {})
    } catch {}
  }
  const endDemo = (fromUser) => {
    const s = sess.current
    if (fromUser && s && s.ws.readyState === 1) {
      try { s.ws.send(JSON.stringify({ type: 'end' })) } catch {}
    }
    if (s) beacon('demo_end', s.agentId)
    cleanup()
    setPhase('ended')
    setStatus(t('Demo ended.'))
    setLines(prev => prev.map(l => ({ ...l, hidden: false })))
  }

  const start = async (index) => {
    if (sess.current) return
    const agent = DEMO_AGENTS[index]
    setActive(index)
    setLines([])
    setElapsed(0)
    // iOS Safari: create + unlock the AudioContext synchronously inside
    // the click gesture, BEFORE any await.
    if ('audioSession' in navigator) { try { navigator.audioSession.type = 'play-and-record' } catch {} }
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    unlockAudio(ctx)
    setAudioState(ctx.state)
    ctx.onstatechange = () => {
      setAudioState(ctx.state)
      setShowResume(!!sess.current && ctx.state !== 'running')
    }
    setPhase('connecting')
    setStatus(t('Connecting…'))
    let stream
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } })
    } catch {
      ctx.close().catch(() => {})
      setPhase('error')
      setStatus(t('Microphone blocked. Allow microphone access and try again.'))
      return
    }
    let tk
    try {
      const r = await fetch('/v1/public/voice-demo/ticket', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ agent_id: agent.id }),
      })
      const data = await r.json().catch(() => ({}))
      if (!r.ok) {
        const code = data?.error?.code || ''
        throw new Error(
          code === 'demo_busy' ? t('Demo busy — all slots are taken. Try again in a minute.')
          : code === 'demo_ip_daily_cap' ? t('Daily demo limit reached on this network. Come back tomorrow — or talk to us below.')
          : t('Something went wrong. Please try again.'))
      }
      tk = data
    } catch (e) {
      stream.getTracks().forEach(tr => tr.stop())
      ctx.close().catch(() => {})
      setPhase('error')
      setStatus(e.message || t('Something went wrong. Please try again.'))
      return
    }
    unlockAudio(ctx)
    const ws = new WebSocket(`${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}${tk.ws_path}?ticket=${encodeURIComponent(tk.ticket)}`)
    ws.binaryType = 'arraybuffer'
    const s = { ws, stream, ctx, agentId: agent.id, playAt: 0, startedAt: 0, timer: null, pumpTimer: null,
                src: null, capNode: null, frameShown: false, pending: [], pendingDur: 0, sources: [] }
    sess.current = s
    s.pumpTimer = setInterval(pump, 120)

    const src = ctx.createMediaStreamSource(stream)
    s.src = src
    // Mic level meter: phone-speaker echo cancellation can eat the
    // visitor's voice, so show them plainly whether they are heard.
    try {
      const analyser = ctx.createAnalyser()
      analyser.fftSize = 512
      src.connect(analyser)
      const buf = new Uint8Array(analyser.fftSize)
      s.meterTimer = setInterval(() => {
        analyser.getByteTimeDomainData(buf)
        let peak = 0
        for (let i = 0; i < buf.length; i++) peak = Math.max(peak, Math.abs(buf[i] - 128) / 128)
        setMicLevel(Math.min(1, peak * 2.2))
      }, 100)
    } catch {}
    const sendPcm = (floats) => { if (ws.readyState === 1) ws.send(pcm16(floats, ctx.sampleRate)) }
    if (ctx.audioWorklet) {
      const code = `class Cap extends AudioWorkletProcessor { process(inputs) { const ch = inputs[0] && inputs[0][0]; if (ch) this.port.postMessage(ch.slice(0)); return true; } } registerProcessor("demo-cap", Cap);`
      try {
        await ctx.audioWorklet.addModule(URL.createObjectURL(new Blob([code], { type: 'application/javascript' })))
        const node = new AudioWorkletNode(ctx, 'demo-cap')
        node.port.onmessage = (e) => sendPcm(e.data)
        src.connect(node)
        s.capNode = node
      } catch { /* fall through to the legacy capture path */ }
    }
    if (!s.capNode) {
      const node = ctx.createScriptProcessor(4096, 1, 1)
      node.onaudioprocess = (e) => sendPcm(e.inputBuffer.getChannelData(0).slice(0))
      src.connect(node); node.connect(ctx.destination)
      s.capNode = node
    }

    ws.onmessage = (ev) => {
      if (typeof ev.data !== 'string') { play(ev.data); return }
      let m; try { m = JSON.parse(ev.data) } catch { return }
      if (m.type === 'ready') {
        s.startedAt = Date.now()
        setAudioState(ctx.state)
        setShowResume(ctx.state !== 'running')
        setPhase('live')
        setStatus(t('Live — just talk.'))
        beacon('demo_start', agent.id)
        s.timer = setInterval(() => {
          const secs = Math.floor((Date.now() - s.startedAt) / 1000)
          setElapsed(secs)
          if (secs >= 30 && !s.beacon30) { s.beacon30 = true; beacon('demo_30s', agent.id) }
        }, 500)
      } else if (m.type === 'transcript') {
        // Assistant text completes server-side while its audio is still
        // queued here — hold the line until playback reaches the end of
        // the audio queued at its arrival (interrupt/end reveals all).
        const line = m.role === 'user'
          ? { role: 'user', text: m.text || '', hidden: false, at: 0, seq: m.seq }
          : { role: 'assistant', text: m.text || '', hidden: true, at: queueEnd(), seq: m.seq }
        setLines(prev => [...prev, line])
        pump()
      } else if (m.type === 'transcript_zh') {
        // Chinese gloss for non-Chinese demos, matched by seq; arrives
        // after the line itself and never blocks it.
        setLines(prev => prev.map(l => (l.seq === m.seq ? { ...l, zh: m.text } : l)))
      } else if (m.type === 'interrupt') {
        interrupt()
      } else if (m.type === 'error') {
        fail(m.code === 'trial_busy'
          ? t('Demo busy — all slots are taken. Try again in a minute.')
          : t('Something went wrong. Please try again.'))
      } else if (m.type === 'ended') {
        beacon('demo_end', agent.id)
        cleanup()
        setPhase('ended')
        setStatus(m.reason === 'trial_max_duration'
          ? t("Time's up — that's the 3-minute demo cap.")
          : t('Demo ended.'))
        setLines(prev => prev.map(l => ({ ...l, hidden: false })))
      }
    }
    ws.onclose = () => { if (sess.current) endDemo(false) }
  }

  useEffect(() => () => cleanup(), [])
  useEffect(() => {
    const box = boxRef.current
    if (box) box.scrollTop = box.scrollHeight
  }, [lines])

  const cta = (target) => beacon('cta_click', active >= 0 ? DEMO_AGENTS[active].id : null, target)

  const busy = phase === 'connecting' || phase === 'live'
  const mm = `${Math.floor(elapsed / 60)}:${String(elapsed % 60).padStart(2, '0')}`

  return (
    <section className="v4-live-demo" id="live-demo">
      <header>
        <span>{t('LIVE DEMO · NO SIGN-UP')}</span>
        <h2>{t('Talk to an agent. Right now, in your browser.')}</h2>
        <p>{t('Six production-style agents, live. Pick one, allow the microphone, and talk — interrupt it, go silent, change the subject. Each demo runs up to 3 minutes.')}</p>
      </header>
      <p className="live-demo-headphones">{t('Headphones recommended — on speakerphone, echo cancellation can swallow your voice.')}</p>
      <div className="live-demo-grid">
        {DEMO_AGENTS.map((agent, i) => (
          <article key={agent.id} className={active === i && phase !== 'idle' ? 'is-live' : ''}>
            <span>{t(agent.scene)}</span>
            <h3>{t(agent.name)}</h3>
            <p>{t(agent.hint)}</p>
            {agent.try && <p className="live-demo-try">{t(agent.try)}</p>}
            {agent.speak && <p className="live-demo-speak">{t(agent.speak)}</p>}
            {!(active === i && busy) && (
              <button type="button" disabled={busy} onClick={() => start(i)}>
                {active === i && phase === 'connecting' ? t('Connecting…') : t('Talk now')}
              </button>
            )}
            {active === i && phase !== 'idle' && (
              <div className="live-demo-panel">
                <div className="live-demo-bar">
                  <span>{status}</span>
                  {phase === 'live' && <span className="live-demo-timer">{mm} / 3:00</span>}
                  {audioState && <span className="live-demo-audio">{`audio: ${audioState}`}</span>}
                  {showResume && (
                    <button type="button" onClick={() => {
                      const s = sess.current
                      if (s) { unlockAudio(s.ctx); setTimeout(() => setShowResume(s.ctx.state !== 'running'), 300) }
                    }}>{t('Tap to restore sound')}</button>
                  )}
                  {busy && <button type="button" className="live-demo-end" onClick={() => endDemo(true)}>{t('End demo')}</button>}
                </div>
                {busy && (
                  <div className="live-demo-meter" aria-label={t('Your microphone level')}>
                    <span>{t('Your voice')}</span>
                    <div><i style={{ width: `${Math.round(micLevel * 100)}%` }} /></div>
                  </div>
                )}
                <div className="live-demo-transcript" ref={boxRef}>
                  {lines.filter(l => !l.hidden).map((l, j) => (
                    <div key={j} className={l.role}>
                      <b>{l.role === 'user' ? t('You') : t('Agent')}:</b> {l.text}
                      {l.zh && <small className="live-demo-zh">{l.zh}</small>}
                    </div>
                  ))}
                </div>
                {(phase === 'ended' || phase === 'error') && (
                  <div className="live-demo-cta">
                    <strong>{t('Want this on your own calls?')}</strong>
                    <a href="#pricing" onClick={() => cta('pricing')}>{t('Estimate your cost')}</a>
                    <a href="https://t.me/frankskd" target="_blank" rel="noreferrer" onClick={() => cta('telegram')}>{t('Book a pilot on Telegram')}</a>
                    <a href="https://wa.me/85298408659" target="_blank" rel="noreferrer" onClick={() => cta('whatsapp')}>{t('Chat on WhatsApp')}</a>
                  </div>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
      <small className="live-demo-privacy">{t('Demo conversations are transcribed to improve quality and deleted within 7 days. No audio is recorded. Brands in the demos are fictional.')}</small>
    </section>
  )
}
