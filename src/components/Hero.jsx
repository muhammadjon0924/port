import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { Github, Mail, ArrowDown, Atom, Braces, Code2 } from 'lucide-react'
import { GH, MAIL } from '../data'
import { go, Magnetic } from './ui'
const Hero3D = lazy(() => import('./Hero3D'))
const up = (i, ready) => ({ initial: { opacity: 0, y: 30 }, animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }, transition: { delay: 0.2 + i * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] } })
const chips = [[Atom, 'React', 'left-0 top-[12%]', 0], [Braces, 'JavaScript', 'right-0 top-[30%]', 1], [Code2, 'HTML', 'left-[6%] bottom-[10%]', 2]]
export default function Hero({ ready }) {
  return (
    <section id="home" className="relative flex min-h-screen items-center px-5 pb-16 pt-32">
      <div className="wrap grid items-center gap-10 md:grid-cols-2">
        <div>
          <motion.span {...up(0, ready)} className="chip inline-flex items-center gap-2 !border-emerald-400/30 tracking-[.2em]"><i className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />AVAILABLE FOR WORK</motion.span>
          <motion.p {...up(1, ready)} className="mt-6 text-xl t-muted">Hi, I'm Muhammadjon.</motion.p>
          <motion.h1 {...up(2, ready)} className="mt-2 text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">CREATIVE <span className="grad">FRONTEND</span> DEVELOPER</motion.h1>
          <motion.p {...up(3, ready)} className="mt-6 max-w-md t-muted">I build modern, responsive, interactive and visually stunning digital experiences using modern frontend technologies.</motion.p>
          <motion.div {...up(4, ready)} className="mt-8 flex flex-wrap gap-4">
            <Magnetic><button className="btn-primary" onClick={() => go('projects')}>Explore My Work</button></Magnetic>
            <Magnetic><a className="btn-glass" href="/Muhammadjon-CV.pdf" download>Download CV</a></Magnetic>
          </motion.div>
          <motion.div {...up(5, ready)} className="mt-10 flex items-center gap-3">
            <a href={GH} target="_blank" rel="noreferrer" aria-label="GitHub" className="btn-glass !p-3"><Github size={18} /></a>
            <a href={`mailto:${MAIL}`} aria-label="Email" className="btn-glass !p-3"><Mail size={18} /></a>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }} transition={{ duration: 1 }} className="relative mx-auto h-[420px] w-full max-w-lg md:h-[580px]">
          <div className="pointer-events-none absolute inset-0"><Suspense fallback={<div className="orb mx-auto mt-24 h-64 w-64 rounded-full" />}><Hero3D /></Suspense></div>
          {chips.map(([I, l, pos, i]) => (
            <motion.div key={l} animate={{ y: [0, -12, 0] }} transition={{ repeat: Infinity, duration: 4 + i, ease: 'easeInOut' }} className={`glass absolute flex items-center gap-2 !rounded-2xl px-3 py-2 text-xs ${pos}`}><I size={16} className="text-[color:var(--sky)]" />{l}</motion.div>
          ))}
        </motion.div>
      </div>
      <button onClick={() => go('about')} aria-label="Scroll down" className="absolute bottom-6 left-1/2 -translate-x-1/2 t-faint hover:text-[color:var(--text)]"><ArrowDown className="animate-bounce" /></button>
    </section>
  )
}
