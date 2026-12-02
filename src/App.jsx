import { useState } from 'react'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import { About, Skills, Projects, Journey, Services } from './components/Sections'
import Contact from './components/Contact'
import Footer from './components/Footer'
export default function App() {
  const [ready, setReady] = useState(false)
  return (
    <>
      <Loader onDone={() => setReady(true)} />
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-violet-600/15 blur-[140px]" />
        <div className="absolute -right-40 top-1/2 h-[500px] w-[500px] rounded-full bg-sky-500/10 blur-[140px]" />
      </div>
      <Navbar ready={ready} />
      <main><Hero ready={ready} /><About /><Skills /><Projects /><Journey /><Services /><Contact /></main>
      <Footer />
    </>
  )
}
