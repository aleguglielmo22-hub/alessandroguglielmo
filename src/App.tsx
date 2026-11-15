import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import Home from './pages/Home'

/** Porta alla sezione corretta quando si atterra su /#chi-sono da un'altra pagina. */
function ScrollToHash() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    const id = decodeURIComponent(hash.slice(1))
    // rAF: attende che la pagina di destinazione sia montata
    const raf = requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
    return () => cancelAnimationFrame(raf)
  }, [pathname, hash])

  return null
}

export default function App() {
  return (
    <div className="grain flex min-h-dvh flex-col">
      <ScrollToHash />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          {/* Lavori/Analisi sospesi finché non ci sono lavori reali: per riattivarli
              ripristina qui <Route path="/analisi" element={<Analisi />} />, la sezione
              <WorksPreview /> in pages/Home.tsx e il menu «Analisi» in components/Navbar.tsx. */}
          {/* Qualsiasi altro percorso (anche /analisi) torna alla homepage */}
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
