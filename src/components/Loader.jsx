import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
const C = 2 * Math.PI * 62
const status = (p) => (p < 30 ? 'Preparing interface' : p < 65 ? 'Loading 3D scene' : p < 98 ? 'Polishing details' : 'Ready')
export default function Loader({ onDone }) {
  const [p, setP] = useState(0), [show, setShow] = useState(true)
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let ready = false, raf, done = false
    Promise.all([import('./Hero3D').catch(() => {}), document.fonts ? document.fonts.ready : null, new Promise((r) => (document.readyState === 'complete' ? r() : window.addEventListener('load', r, { once: true })))]).then(() => (ready = true))
    const t0 = performance.now(), min = still ? 300 : 2400
    const finish = () => { if (done) return; done = true; setTimeout(() => { setShow(false); document.body.style.overflow = ''; onDone() }, 350) }
    const tick = (now) => {
      const t = Math.min((now - t0) / min, 1)
      const v = Math.min((1 - Math.pow(1 - t, 3)) * 100, ready ? 100 : 92)
      setP(v); if (v >= 100) return finish(); raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); document.body.style.overflow = '' }
  }, [])
  return (
    <AnimatePresence>
      {show && (
        <motion.div role="status" aria-live="polite" aria-label="Loading" initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.06, filter: 'blur(16px)' }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-[var(--loader)] backdrop-blur-3xl backdrop-saturate-150">
          <motion.div aria-hidden animate={{ x: [0, 50, 0], y: [0, -30, 0] }} transition={{ repeat: Infinity, duration: 9, ease: 'easeInOut' }} className="absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-violet-500/30 blur-[120px]" />
          <motion.div aria-hidden animate={{ x: [0, -50, 0], y: [0, 30, 0] }} transition={{ repeat: Infinity, duration: 11, ease: 'easeInOut' }} className="absolute -right-24 bottom-1/4 h-96 w-96 rounded-full bg-sky-400/25 blur-[120px]" />
          <div className="relative flex flex-col items-center">
            <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="relative grid h-36 w-36 place-items-center">
              <svg className="absolute inset-0 -rotate-90" viewBox="0 0 136 136" aria-hidden>
                <defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8B5CF6" /><stop offset="1" stopColor="#38BDF8" /></linearGradient></defs>
                <circle cx="68" cy="68" r="62" fill="none" stroke="var(--border)" strokeWidth="3" />
                <circle cx="68" cy="68" r="62" fill="none" stroke="url(#lg)" strokeWidth="3.5" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - p / 100)} style={{ filter: 'drop-shadow(0 0 6px rgba(139,92,246,.8))' }} />
              </svg>
              <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }} className="ios grid h-24 w-24 place-items-center rounded-[30px] shadow-[inset_0_1px_0_var(--hl),0_25px_70px_rgba(139,92,246,.4)]">
                <span className="grad text-5xl font-bold">M</span>
              </motion.div>
            </motion.div>
            <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8 }} className="t-main mt-8 text-sm font-semibold tracking-[.45em]">MUHAMMADJON</motion.p>
            <div className="mt-3 h-4"><AnimatePresence mode="wait"><motion.p key={status(p)} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }} className="t-muted text-[11px] uppercase tracking-[.3em]">{status(p)}</motion.p></AnimatePresence></div>
            <p className="t-faint mt-4 text-xs tabular-nums">{Math.round(p)}%</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
