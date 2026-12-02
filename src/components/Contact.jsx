import { useState } from 'react'
import { Mail, Phone, Github, Send } from 'lucide-react'
import { GH, MAIL, TEL, TEL_LABEL } from '../data'
import { Reveal, Heading, Magnetic } from './ui'
export default function Contact() {
  const [f, setF] = useState({ name: '', email: '', message: '' }), [err, setErr] = useState({}), [status, setStatus] = useState('')
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    const x = {}
    if (f.name.trim().length < 2) x.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) x.email = 'Please enter a valid email.'
    if (f.message.trim().length < 10) x.message = 'Message must be at least 10 characters.'
    setErr(x); if (Object.keys(x).length) return setStatus('')
    setStatus('Your email app is opening with the message prefilled. Nothing is sent from this page — no backend is connected, so press Send in your email app.')
    window.location.href = `mailto:${MAIL}?subject=${encodeURIComponent('Portfolio message from ' + f.name)}&body=${encodeURIComponent(f.message + '\n\n— ' + f.name + ' (' + f.email + ')')}`
  }
  const cards = [[Mail, 'Email', MAIL, `mailto:${MAIL}`], [Phone, 'Phone', TEL_LABEL, `tel:${TEL}`], [Github, 'GitHub', 'muhammadjon0924', GH]]
  const Err = ({ k }) => err[k] ? <p role="alert" className="mt-1 text-xs text-rose-400">{err[k]}</p> : null
  return (
    <section id="contact" className="section"><div className="wrap">
      <Heading eyebrow="Bog'lanish" title="LET'S BUILD SOMETHING GREAT." />
      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4">
          {cards.map(([I, k, v, h], i) => <Reveal key={k} delay={i * 0.08}><a href={h} target={k === 'GitHub' ? '_blank' : undefined} rel="noreferrer" className="glass glow flex items-center gap-4 p-5 transition hover:scale-[1.02]"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-violet-500/15 text-[color:var(--vio)]"><I size={20} /></span><span className="min-w-0"><span className="block text-xs uppercase tracking-widest t-faint">{k}</span><span className="block truncate">{v}</span></span></a></Reveal>)}
        </div>
        <Reveal delay={0.1}><form onSubmit={submit} noValidate className="glass space-y-4 p-6 md:p-8">
          <div><label htmlFor="n" className="sr-only">Name</label><input id="n" className="field" placeholder="Your name" value={f.name} onChange={set('name')} aria-invalid={!!err.name} /><Err k="name" /></div>
          <div><label htmlFor="e" className="sr-only">Email</label><input id="e" type="email" className="field" placeholder="Your email" value={f.email} onChange={set('email')} aria-invalid={!!err.email} /><Err k="email" /></div>
          <div><label htmlFor="m" className="sr-only">Message</label><textarea id="m" rows={5} className="field resize-none" placeholder="Your message" value={f.message} onChange={set('message')} aria-invalid={!!err.message} /><Err k="message" /></div>
          <Magnetic><button type="submit" className="btn-primary"><Send size={16} />Send message</button></Magnetic>
          <p role="status" className="text-sm text-[color:var(--sky)]">{status}</p>
        </form></Reveal>
      </div>
    </div></section>
  )
}
