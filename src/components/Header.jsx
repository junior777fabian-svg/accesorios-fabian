import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-ink/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-center px-4">
        <Link to="/" aria-label="Accesorios Fabian, inicio" className="flex items-center gap-3">
          <img
            src="/logo.png"
            alt="Emblema Accesorios Fabian"
            className="h-10 w-10 object-contain sm:h-11 sm:w-11"
          />
          <span className="font-serif text-lg font-medium uppercase tracking-[0.35em] text-pearl sm:text-xl">
            Accesorios Fabian
          </span>
        </Link>
      </div>
    </header>
  )
}
