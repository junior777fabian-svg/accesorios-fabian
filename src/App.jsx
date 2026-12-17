import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import Catalog from './pages/Catalog.jsx'
import ProductDetail from './pages/ProductDetail.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Catalog />} />
        <Route path="/reloj/:id" element={<ProductDetail />} />
        <Route path="*" element={<Catalog />} />
      </Routes>
      <footer className="border-t border-black/10 pb-28 pt-10 text-center text-sm text-mute lg:pb-10">
        <img src="/logo.png" alt="Accesorios Fabian" className="mx-auto mb-3 h-12 w-12 object-contain" />
        <p className="font-serif text-lg uppercase tracking-[0.4em] text-pearl">Accesorios Fabian</p>
        <p className="mt-1">© {new Date().getFullYear()} · Todos los derechos reservados</p>
      </footer>
    </div>
  )
}
