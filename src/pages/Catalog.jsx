import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import ProductCard from '../components/ProductCard.jsx'
import { brands, products } from '../data/products.js'

const Grid = ({ items }) => (
  <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
    {items.map((p) => (
      <ProductCard key={p.id} product={p} />
    ))}
  </div>
)

export default function Catalog() {
  const [brand, setBrand] = useState('Todos')
  const [query, setQuery] = useState('')

  const selectBrand = (b) => {
    setBrand(b)
    const el = document.getElementById('coleccion')
    if (el && window.scrollY > el.offsetTop + 120) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter(
      (p) =>
        (brand === 'Todos' || p.brand === brand) &&
        (!q ||
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          (p.specs?.Modelo && p.specs.Modelo.toLowerCase().includes(q)) ||
          p.highlights.some((h) => h.toLowerCase().includes(q))),
    )
  }, [brand, query])

  const groups = useMemo(
    () =>
      brands
        .filter((b) => b !== 'Todos')
        .map((b) => [b, filtered.filter((p) => p.brand === b)])
        .filter(([, l]) => l.length > 0),
    [filtered],
  )

  return (
    <main>
      <section className="px-4 pb-10 pt-10 text-center sm:pb-14 sm:pt-14">
        <img
          src="/logo.png"
          alt="Accesorios Fabian"
          className="fade-up mx-auto mb-4 h-16 w-16 object-contain sm:h-20 sm:w-20"
        />
        <p className="fade-up text-[11px] uppercase tracking-[0.5em] text-pearl-deep">9 Marcas · 90 Modelos</p>
        <h1 className="fade-up d1 mx-auto mt-4 max-w-2xl font-serif text-4xl font-normal leading-tight sm:text-6xl">
          <span className="pearl-text">Relojes que hablan</span>
          <br />
          <span className="pearl-text italic">por ti</span>
        </h1>
        <div className="fade-up d2 mx-auto mt-6 h-px w-16 bg-pearl-deep/60" />
        <p className="fade-up d2 mx-auto mt-5 max-w-lg text-sm leading-relaxed text-mute">
          Poedagar, Casio, G-Shock, Curren, Seiko, Citizen, Orient, Fossil y Bulova. Elige tu modelo, define la cantidad y haz tu pedido por WhatsApp.
        </p>
      </section>

      <section id="coleccion" className="mx-auto max-w-7xl scroll-mt-16 px-4 pb-20">
        <div className="sticky top-16 z-30 -mx-4 border-y border-black/10 bg-ink/95 px-4 py-3 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="no-scrollbar -mx-1 flex min-w-0 flex-1 items-center gap-1 overflow-x-auto px-1">
              {brands.map((b) => {
                const active = brand === b
                return (
                  <button
                    key={b}
                    onClick={() => selectBrand(b)}
                    className={`shrink-0 rounded-full px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] transition ${
                      active
                        ? 'bg-pearl-deep text-white shadow-sm'
                        : 'text-mute hover:bg-panel hover:text-pearl'
                    }`}
                  >
                    {b}
                  </button>
                )
              })}
            </div>
            <div className="relative w-full shrink-0 lg:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mute" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar marca o modelo..."
                aria-label="Buscar reloj"
                className="w-full rounded-full border border-black/10 bg-white/80 py-2 pl-9 pr-4 text-sm outline-none placeholder:text-mute focus:border-pearl-deep"
              />
            </div>
          </div>
        </div>

        <div className="pt-10">
          {filtered.length === 0 ? (
            <p className="py-16 text-center text-mute">No encontramos relojes con esa búsqueda.</p>
          ) : brand === 'Todos' ? (
            groups.map(([name, list]) => (
              <div key={name} className="mb-16">
                <div className="mb-7 flex items-baseline gap-4">
                  <h2 className="font-serif text-2xl text-pearl sm:text-3xl">{name}</h2>
                  <span className="text-xs uppercase tracking-[0.2em] text-mute">{list.length} modelos</span>
                  <span className="h-px flex-1 bg-black/10" />
                  <button
                    onClick={() => selectBrand(name)}
                    className="text-[11px] font-medium uppercase tracking-[0.22em] text-pearl-deep transition hover:text-pearl"
                  >
                    Ver marca →
                  </button>
                </div>
                <Grid items={list} />
              </div>
            ))
          ) : (
            <div>
              <div className="mb-7 flex items-baseline justify-between border-b border-black/10 pb-4">
                <div>
                  <h2 className="font-serif text-2xl text-pearl sm:text-3xl">{brand}</h2>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-mute">{filtered.length} modelos disponibles</p>
                </div>
                <button
                  onClick={() => selectBrand('Todos')}
                  className="text-[11px] font-medium uppercase tracking-[0.22em] text-pearl-deep transition hover:text-pearl"
                >
                  ← Ver todas las marcas
                </button>
              </div>
              <Grid items={filtered} />
            </div>
          )}
        </div>
      </section>

      <section className="border-t border-black/10 px-4 py-14">
        <div className="mx-auto grid max-w-4xl gap-8 text-center sm:grid-cols-3">
          {[
            ['I', 'Elige tu reloj', 'Explora nuestras 9 marcas y entra al modelo que te guste.'],
            ['II', 'Define la cantidad', 'Por unidad, media docena o más de 12 unidades por mayor.'],
            ['III', 'Confirma por WhatsApp', 'Enviamos tu pedido listo con el reloj y la cantidad.'],
          ].map(([n, t, d]) => (
            <div key={n}>
              <p className="font-serif text-2xl italic text-pearl-deep">{n}</p>
              <h3 className="mt-2 text-sm font-semibold uppercase tracking-[0.2em]">{t}</h3>
              <p className="mt-2 text-sm text-mute">{d}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
