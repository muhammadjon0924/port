import { motion } from 'framer-motion'
import { ArrowUpRight, Github, GraduationCap, Target, BookOpen } from 'lucide-react'
import { SKILLS, PROJECTS, SERVICES } from '../data'
import { Reveal, Tilt, Heading, Photo } from './ui'
export function About() {
  const info = [['Position', 'Frontend Developer'], ['Location', 'Uzbekistan'], ['Learning at', 'IT Live'], ['Focus', 'Frontend Development']]
  return (
    <section id="about" className="section"><div className="wrap">
      <Heading eyebrow="Men haqimda" title="ABOUT ME" />
      <div className="grid items-center gap-10 md:grid-cols-5">
        <Reveal className="md:col-span-2"><Tilt className="glass overflow-hidden p-3"><Photo src="/images/profile.png" label="Your photo" className="aspect-[4/5] w-full rounded-[22px]" /></Tilt></Reveal>
        <div className="space-y-6 md:col-span-3">
          <Reveal><h3 className="text-3xl font-bold">Muhammadjon Shokirjonov</h3></Reveal>
          <Reveal delay={0.1} className="space-y-4 t-muted">
            <p>Men zamonaviy web texnologiyalar yordamida chiroyli, tezkor va foydalanuvchilar uchun qulay web ilovalar yaratishga qiziqadigan Frontend Developerman.</p>
            <p>Hozirda IT Live platformasida dasturlash bo'yicha tahsil olaman. Frontend yo'nalishida bilimlarimni rivojlantirib, JavaScript, React va boshqa zamonaviy texnologiyalar bilan ishlayman.</p>
            <p>Men yangi texnologiyalarni o'rganishni, katta loyihalar ustida ishlashni va kreativ yechimlar yaratishni yaxshi ko'raman.</p>
          </Reveal>
          <div className="grid grid-cols-2 gap-4">
            {info.map(([k, v], i) => <Reveal key={k} delay={i * 0.08}><div className="glass glow p-5 transition"><p className="text-xs uppercase tracking-widest t-faint">{k}</p><p className="mt-1 font-medium">{v}</p></div></Reveal>)}
          </div>
        </div>
      </div>
    </div></section>
  )
}
export function Skills() {
  return (
    <section id="skills" className="section"><div className="wrap">
      <Heading eyebrow="Texnologiyalar" title="MY TECH STACK" />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {SKILLS.map(([n, I], i) => <Reveal key={n} delay={(i % 5) * 0.06}><Tilt max={14} className="glass glow flex flex-col items-center gap-4 p-7 text-center transition"><I size={34} className="text-[color:var(--vio)]" /><span className="text-sm font-medium">{n}</span></Tilt></Reveal>)}
      </div>
    </div></section>
  )
}
const LinkBtn = ({ href, children, ghost }) => href
  ? <a href={href} target="_blank" rel="noreferrer" className={ghost ? 'btn-glass !py-2' : 'btn-primary !py-2'}>{children}</a>
  : <button disabled aria-disabled title="URL not added yet" className="btn-glass !py-2 cursor-not-allowed opacity-40 hover:!scale-100">{children}</button>
export function Projects() {
  return (
    <section id="projects" className="section"><div className="wrap">
      <Heading eyebrow="Mening loyihalarim" title="SELECTED WORKS" />
      <div className="grid gap-8 lg:grid-cols-3">
        {PROJECTS.map((p, i) => (
          <Reveal key={p.n} delay={i * 0.1}><Tilt max={6} className="glass glow group flex h-full flex-col overflow-hidden transition">
            <Photo src={p.img} label={`${p.t} preview`} className="aspect-video w-full transition duration-700 group-hover:scale-105" />
            <div className="flex flex-1 flex-col p-6">
              <p className="text-xs tracking-widest text-[color:var(--sky)]">{p.n} — {p.c}</p>
              <h3 className="mt-2 text-xl font-bold">{p.t}</h3>
              <p className="mt-2 flex-1 text-sm t-muted">{p.d}</p>
              <div className="mt-4 flex flex-wrap gap-2">{p.tech.map((t) => <span key={t} className="chip">{t}</span>)}</div>
              <div className="mt-6 flex gap-3"><LinkBtn href={p.live}>View Project <ArrowUpRight size={14} /></LinkBtn><LinkBtn href={p.repo} ghost><Github size={14} /> GitHub</LinkBtn></div>
            </div>
          </Tilt></Reveal>
        ))}
      </div>
    </div></section>
  )
}
export function Journey() {
  const items = [[GraduationCap, 'Education', 'IT LIVE', 'Programming Education'], [Target, 'Current focus', 'Frontend Development', 'Building modern, responsive web interfaces'], [BookOpen, 'Learning', 'JavaScript, React.js, Python', 'Expanding skills across the modern web stack']]
  return (
    <section id="experience" className="section"><div className="wrap max-w-3xl">
      <Heading eyebrow="Experience & Education" title="MY JOURNEY" />
      <div className="relative space-y-8 border-l border-[color:var(--border)] pl-8">
        {items.map(([I, k, t, d], i) => (
          <motion.div key={k} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.7 }} className="relative">
            <span className="absolute -left-[50px] grid h-9 w-9 place-items-center rounded-full border border-[color:var(--border)] bg-[var(--bg2)] text-[color:var(--vio)] shadow-[0_0_20px_rgba(139,92,246,.5)]"><I size={16} /></span>
            <div className="glass glow p-6 transition"><p className="text-xs uppercase tracking-widest text-[color:var(--sky)]">{k}</p><h3 className="mt-1 text-xl font-semibold">{t}</h3><p className="mt-1 text-sm t-muted">{d}</p></div>
          </motion.div>
        ))}
      </div>
    </div></section>
  )
}
export function Services() {
  return (
    <section id="services" className="section"><div className="wrap">
      <Heading eyebrow="Xizmatlar" title="WHAT I OFFER" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map(([n, I], i) => <Reveal key={n} delay={(i % 3) * 0.08}><Tilt max={10} className="glass glow h-full p-8 transition"><I size={30} className="text-[color:var(--sky)]" /><h3 className="mt-5 text-lg font-semibold">{n}</h3></Tilt></Reveal>)}
      </div>
    </div></section>
  )
}
