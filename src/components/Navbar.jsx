import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, ChevronRight } from 'lucide-react'
import { NAV } from '../data'
import { go, Magnetic, ThemeToggle } from './ui'
export default function Navbar({ ready }) {
  const [scrolled, setS] = useState(false), [open, setO] = useState(false), [active, setA] = useState('home')
  useEffect(() => {
    const f = () => setS(window.scrollY > 40); f()
    window.addEventListener('scroll', f, { passive: true })
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setA(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    NAV.forEach(([id]) => { const el = document.getElementById(id); el && io.observe(el) })
    const esc = (e) => e.key === 'Escape' && setO(false); window.addEventListener('keydown', esc)
    return () => { window.removeEventListener('scroll', f); window.removeEventListener('keydown', esc); io.disconnect() }
  }, [])
  const nav = (id) => { setO(false); go(id) }
  return (
    <header className="fixed inset-x-0 top-4 z-50 flex flex-col items-center px-4">
      <motion.nav aria-label="Main" initial={{ y: -80, opacity: 0 }} animate={ready ? { y: 0, opacity: 1 } : {}} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`ios relative z-10 flex w-full items-center justify-between rounded-full transition-all duration-500 ${scrolled ? 'max-w-3xl bg-[var(--bar)] px-3 py-2' : 'max-w-4xl bg-[var(--barlite)] px-4 py-2.5'}`}>
        <button onClick={() => nav('home')} className="pl-2 text-sm font-bold tracking-[.25em]">MUHAMMADJON</button>
        <ul className="hidden items-center gap-0.5 md:flex">
          {NAV.filter(([id]) => id !== 'contact').map(([id, l]) => (
            <li key={id}><button onClick={() => nav(id)} aria-current={active === id ? 'page' : undefined} className={`relative rounded-full px-3.5 py-2 text-sm transition hover:scale-105 ${active === id ? 't-main' : 't-muted'}`}>
              {active === id && <motion.span layoutId="pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} className="absolute inset-0 rounded-full bg-[var(--glass2)] shadow-[inset_0_1px_0_var(--hl)]" />}<span className="relative">{l}</span></button></li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <span className="hidden md:block"><ThemeToggle /></span>
          <span className="hidden md:block"><Magnetic><button onClick={() => nav('contact')} className="btn-primary !px-5 !py-2">Contact</button></Magnetic></span>
          <button className="ios grid h-9 w-9 place-items-center rounded-full md:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setO(!open)}>{open ? <X size={18} /> : <Menu size={18} />}</button>
        </div>
      </motion.nav>
      <AnimatePresence>
        {open && (<>
          <motion.button aria-label="Close menu" onClick={() => setO(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 -z-0 bg-black/30 backdrop-blur-sm md:hidden" />
          <motion.div initial={{ opacity: 0, scale: 0.92, y: -16 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.94, y: -10 }} transition={{ type: 'spring', stiffness: 420, damping: 32 }} style={{ transformOrigin: 'top right' }}
            className="ios relative z-10 mt-2 w-full max-w-4xl overflow-hidden rounded-[28px] md:hidden">
            <ul>
              {NAV.map(([id, l], i) => (
                <motion.li key={id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }} className="border-b border-[color:var(--border)] last:border-0">
                  <button onClick={() => nav(id)} className={`flex w-full items-center justify-between px-5 py-4 text-left text-base ${active === id ? 'grad font-semibold' : ''}`}>{l}<ChevronRight size={16} className="t-faint" /></button>
                </motion.li>
              ))}
            </ul>
            <div className="flex items-center justify-between border-t border-[color:var(--border)] px-5 py-3"><span className="t-muted text-sm">Appearance</span><ThemeToggle /></div>
          </motion.div>
        </>)}
      </AnimatePresence>
    </header>
  )
}
