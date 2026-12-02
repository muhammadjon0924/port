import { lazy, Suspense, useRef } from 'react'
import { useInView } from 'framer-motion'
import { ArrowUp, Github, Mail } from 'lucide-react'
import { GH, MAIL } from '../data'
import { go } from './ui'
const Footer3D = lazy(() => import('./Footer3D'))
export default function Footer() {
  const ref = useRef(), seen = useInView(ref, { margin: '200px' })
  const links = [['home', 'Home'], ['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'], ['contact', 'Contact']]
  return (
    <footer ref={ref} className="relative mt-10 flex min-h-[720px] flex-col justify-between overflow-hidden border-t border-[color:var(--border)] bg-[var(--bar)] px-5 pb-10 pt-24 backdrop-blur-xl">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {seen && <Suspense fallback={<div className="orb absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full" />}><Footer3D active={seen} /></Suspense>}
      </div>
      <div className="wrap relative z-10 text-center">
        <p className="eyebrow">DESIGN. DEVELOP. CREATE.</p>
        <h2 className="mt-4 select-none text-[clamp(2.2rem,11vw,9rem)] font-extrabold leading-none tracking-tight drop-shadow-[0_0_40px_rgba(139,92,246,.5)]"><span className="grad">MUHAMMADJON</span></h2>
      </div>
      <div className="wrap relative z-10 text-center">
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-2">
          {links.map(([id, l]) => <button key={id} onClick={() => go(id)} className="btn-glass !py-2">{l}</button>)}
          <a href={GH} target="_blank" rel="noreferrer" className="btn-glass !py-2"><Github size={15} />GitHub</a>
          <a href={`mailto:${MAIL}`} className="btn-glass !py-2"><Mail size={15} />Email</a>
        </nav>
        <div className="mt-12 flex flex-col items-center justify-between gap-6 text-sm t-muted sm:flex-row">
          <p>© 2026 Muhammadjon. All Rights Reserved.</p>
          <button onClick={() => go('home')} aria-label="Back to top" className="grid h-12 w-12 place-items-center rounded-full border border-[color:var(--border)] bg-[var(--glass)] t-main backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(139,92,246,.6)]"><ArrowUp size={18} /></button>
        </div>
      </div>
    </footer>
  )
}
