import { Component, lazy, Suspense, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Pause, Play } from 'lucide-react'
const Scene = lazy(() => import('./Scene'))

class SceneBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? <span className="scene-fallback-label">Built for your next level.</span> : this.props.children }
}

export default function Hero() {
  const reduced = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(true)
  const [paused, setPaused] = useState(false)
  const stage = useRef(null)
  const video = useRef(null)
  const [videoPaused, setVideoPaused] = useState(false)
  const [videoFailed, setVideoFailed] = useState(false)
  const saveData = Boolean(navigator.connection?.saveData)
  useEffect(() => {
    const element = video.current
    if (!element) return
    if (reduced || saveData || videoPaused || !visible) element.pause()
    else element.play().catch(() => undefined)
  }, [reduced, saveData, videoPaused, visible])
  useEffect(() => {
    if (reduced || !matchMedia('(min-width: 900px)').matches || navigator.connection?.saveData) return
    const timer = setTimeout(() => setEnabled(true), 1800)
    return () => clearTimeout(timer)
  }, [reduced])
  useEffect(() => {
    let inView = true
    const update = () => setVisible(inView && !document.hidden)
    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; update() })
    observer.observe(stage.current.closest('section'))
    document.addEventListener('visibilitychange', update)
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', update) }
  }, [])
  return <section id="home" className="premium-hero">
    <div className="hero-background" aria-hidden="true">
      {!videoFailed && !saveData && !reduced && <video ref={video} src="/background-optimized.mp4" poster="/facility/facility-1.jpg" muted loop playsInline preload="metadata" onError={() => setVideoFailed(true)} />}
    </div>
    {!reduced && !saveData && !videoFailed && <button className="video-control" onClick={() => setVideoPaused(!videoPaused)} aria-label={videoPaused ? 'Play background video' : 'Pause background video'}>{videoPaused ? <Play size={14} /> : <Pause size={14} />}{videoPaused ? 'Play video' : 'Pause video'}</button>}
    <div className="hero-copy">
      <p className="eyebrow"><span className="status-dot" /> DAVANGERE'S SPORTS & FITNESS DESTINATION</p>
      <h1>YOUR NEXT<br /><em>LEVEL.</em><br />STARTS HERE.</h1>
      <p className="hero-description">Strength for everybody. Any age, any stage.<br />A space to train with purpose. A team to move you forward.</p>
      <div className="hero-actions"><a className="action-primary" href="#memberships">Find your membership <ArrowUpRight size={19} /></a><a className="action-secondary" href="#facility">Explore the arena <ArrowUpRight size={17} /></a></div>
      <div className="hero-facts"><div><strong>25,000</strong><span>SQ. FT. OF POSSIBILITY</span></div><div><strong>11</strong><span>COACHES. ONE TEAM.</span></div><div><strong>01</strong><span>STRONGER YOU.</span></div></div>
    </div>
    <div className="hero-art" ref={stage}>
      <div className="art-topline"><span>THE STRENGTH SERIES</span><span>01 / ∞</span></div>
      <div className="orbit orbit-one" /><div className="orbit orbit-two" />
      <span className="art-word" aria-hidden="true">STRONG</span>
      <div className="weight-fallback" aria-hidden="true"><div className="weight-face">SA<span>STRENGTH ARENA</span></div></div>
      {enabled && !reduced && <div className="scene-canvas" aria-hidden="true"><SceneBoundary><Suspense fallback={null}><Scene active={visible && !paused} /></Suspense></SceneBoundary></div>}
      <div className="art-bottomline"><span>BUILT FOR PROGRESS.<br /><b>DESIGNED FOR YOU.</b></span>{!reduced && <button className="scene-control" onClick={() => enabled ? setPaused(!paused) : setEnabled(true)} aria-label={!enabled ? 'Enable interactive 3D' : paused ? 'Resume 3D animation' : 'Pause 3D animation'}>{enabled && !paused ? <Pause size={15} /> : <Play size={15} />}{!enabled ? 'Explore 3D' : paused ? 'Resume' : 'Pause'}</button>}</div>
    </div>
    <div className="hero-bottom"><span>TRAIN WITH INTENT. LIVE WITH STRENGTH.</span><a href="#about">DISCOVER YOUR ARENA ↓</a></div>
  </section>
}
