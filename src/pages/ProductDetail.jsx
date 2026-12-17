import { useEffect, useState } from 'react'
import { Link, useParams, useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowLeft, Check, ChevronLeft, ChevronRight, MessageCircle, Minus, Plus } from 'lucide-react'
import SmartImage from '../components/SmartImage.jsx'
import { products, formatPrice } from '../data/products.js'
import { buildWhatsAppLink, PURCHASE_MODES } from '../config/store.js'

export default function ProductDetail() {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const product = products.find((p) => p.id === id)

  const initialIdx = Math.max(
    0,
    Math.min((product?.images?.length || 1) - 1, parseInt(searchParams.get('i') || '0', 10) || 0),
  )

  const [index, setIndex] = useState(initialIdx)
  const [touchX, setTouchX] = useState(null)
  const [mode, setMode] = useState(null)
  const [bulkQty, setBulkQty] = useState(12)

  useEffect(() => {
    const paramIdx = Math.max(
      0,
      Math.min((product?.images?.length || 1) - 1, parseInt(searchParams.get('i') || '0', 10) || 0),
    )
    setIndex(paramIdx)
    setMode(null)
  }, [id, product, searchParams])

  if (!product) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-20 text-center">
        <p className="text-mute">No encontramos este reloj.</p>
        <Link to="/" className="mt-4 inline-block text-pearl underline">Volver al catálogo</Link>
      </main>
    )
  }

  const n = product.images.length
  const go = (d) => setIndex((i) => (i + d + n) % n)
  const back = () => navigate('/')

  const hasMultiColors = Array.isArray(product.imageColors) && product.imageColors.length > 1
  const selectedColor = hasMultiColors ? product.imageColors[index] : product.color || ''

  const selected = PURCHASE_MODES.find((m) => m.id === mode)
  const qty = !selected ? 0 : selected.id === 'mayor' ? Math.max(12, bulkQty || 12) : selected.qty
  const total = formatPrice(product.price * qty)
  const wa = selected
    ? buildWhatsAppLink({
        id: product.id,
        name: product.name,
        color: selectedColor,
        imageIndex: index,
        imageUrl: product.images[index],
        unitPrice: formatPrice(product.price),
        qty,
        mode,
        total,
      })
    : null

  const onTouchEnd = (e) => {
    if (touchX === null) return
    const dx = e.changedTouches[0].clientX - touchX
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1)
    setTouchX(null)
  }

  const qtyStepNum = hasMultiColors ? 2 : 1
  const contactStepNum = hasMultiColors ? 3 : 2

  const CTA = ({ className = '' }) =>
    wa ? (
      <a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        className={`flex items-center justify-center gap-2 rounded-sm bg-wa px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-wa-dark ${className}`}
      >
        <MessageCircle className="h-5 w-5" /> Enviar pedido · {total}
      </a>
    ) : (
      <button
        disabled
        className={`flex cursor-not-allowed items-center justify-center gap-2 rounded-sm bg-black/5 px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.15em] text-mute ${className}`}
      >
        <MessageCircle className="h-5 w-5" /> Elige una cantidad
      </button>
    )

  return (
    <main className="mx-auto max-w-5xl px-4 pb-32 pt-6 lg:pb-14">
      <button
        onClick={back}
        className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-mute transition hover:text-pearl"
      >
        <ArrowLeft className="h-4 w-4" /> Volver al catálogo
      </button>

      <div className="mt-6 grid gap-8 md:grid-cols-[minmax(0,380px)_1fr] md:gap-12">
        <div className="mx-auto w-full max-w-sm md:max-w-none">
          <div
            className="group relative overflow-hidden rounded-sm border border-black/[0.08] bg-white shadow-sm"
            onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
            onTouchEnd={onTouchEnd}
          >
            <SmartImage
              key={index}
              src={product.images[index]}
              alt={`${product.name} - ${selectedColor || `vista ${index + 1}`}`}
              width={800}
              fit="contain"
              eager
              className="aspect-[4/5]"
            />
            {selectedColor && (
              <span className="absolute bottom-3 left-3 rounded-full border border-black/10 bg-white/95 px-3 py-1 text-xs font-medium text-pearl shadow-sm">
                Color: {selectedColor}
              </span>
            )}
            {n > 1 && (
              <>
                <button
                  onClick={() => go(-1)}
                  aria-label="Imagen anterior"
                  className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-ink/80 p-1.5 text-pearl shadow-sm backdrop-blur"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={() => go(1)}
                  aria-label="Imagen siguiente"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-ink/80 p-1.5 text-pearl shadow-sm backdrop-blur"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>
          {n > 1 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {product.images.map((src, i) => {
                const thumbLabel = hasMultiColors ? product.imageColors[i] : `Vista ${i + 1}`
                return (
                  <button
                    key={src + i}
                    onClick={() => setIndex(i)}
                    aria-label={thumbLabel}
                    title={thumbLabel}
                    className={`h-16 w-14 overflow-hidden rounded-sm border bg-white transition ${
                      i === index ? 'border-pearl-deep ring-1 ring-pearl-deep shadow-sm' : 'border-black/10 opacity-65 hover:opacity-95'
                    }`}
                  >
                    <SmartImage src={src} alt={thumbLabel} width={200} fit="contain" className="h-full w-full" />
                  </button>
                )
              })}
            </div>
          )}
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.35em] text-mute">{product.brand}</p>
          <h1 className="mt-2 font-serif text-3xl leading-tight text-pearl sm:text-4xl">{product.name}</h1>
          <p className="mt-3 flex flex-wrap items-baseline gap-2.5 text-2xl font-medium text-pearl">
            <span>{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <span className="text-base font-normal text-mute line-through">{formatPrice(product.oldPrice)}</span>
            )}
            <span className="text-xs font-normal uppercase tracking-widest text-mute">c/u</span>
          </p>
          <p className="mt-4 text-sm leading-relaxed text-pearl-dim">{product.description}</p>

          <div className="mt-6 border-y border-black/10 py-6">
            {hasMultiColors ? (
              <div className="mb-6">
                <div className="flex items-baseline justify-between">
                  <h2 className="text-[11px] uppercase tracking-[0.3em] text-pearl-deep">1 · Elige el color</h2>
                  <span className="text-xs font-medium text-pearl">{selectedColor}</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.imageColors.map((col, i) => {
                    const active = i === index
                    return (
                      <button
                        key={col + i}
                        onClick={() => setIndex(i)}
                        aria-pressed={active}
                        className={`inline-flex items-center gap-2 rounded-sm border px-3 py-2 text-xs font-medium transition ${
                          active
                            ? 'border-pearl-deep bg-pearl-deep text-white shadow-sm'
                            : 'border-black/15 bg-white text-pearl hover:border-pearl-deep'
                        }`}
                      >
                        <img
                          src={product.images[i]}
                          alt=""
                          className="h-6 w-6 rounded-sm bg-white object-contain"
                        />
                        <span>{col}</span>
                        {active && <Check className="h-3.5 w-3.5" />}
                      </button>
                    )
                  })}
                </div>
              </div>
            ) : (
              selectedColor && (
                <div className="mb-5 flex items-center justify-between rounded-sm border border-black/10 bg-white/80 px-3.5 py-2.5 text-xs">
                  <span className="uppercase tracking-[0.25em] text-mute">Color del modelo</span>
                  <span className="font-semibold text-pearl">{selectedColor}</span>
                </div>
              )
            )}

            <h2 className="text-[11px] uppercase tracking-[0.3em] text-pearl-deep">
              {qtyStepNum} · Elige la cantidad
            </h2>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {PURCHASE_MODES.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMode(m.id)}
                  aria-pressed={mode === m.id}
                  className={`rounded-sm border px-2 py-3 text-center transition ${
                    mode === m.id
                      ? 'border-pearl-deep bg-pearl-deep text-white'
                      : 'border-black/15 text-pearl hover:border-pearl-deep'
                  }`}
                >
                  <span className="block text-sm font-semibold">{m.label}</span>
                  <span className={`block text-xs ${mode === m.id ? 'text-white/80' : 'text-mute'}`}>{m.hint}</span>
                </button>
              ))}
            </div>

            {mode === 'mayor' && (
              <div className="mt-3 flex items-center justify-between rounded-sm bg-panel px-3 py-2">
                <span className="text-sm text-mute">Unidades (mín. 12)</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setBulkQty(Math.max(12, (bulkQty || 12) - 1))}
                    aria-label="Restar"
                    className="rounded-full border border-black/20 p-1.5"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <input
                    type="number"
                    min={12}
                    value={bulkQty}
                    onChange={(e) => setBulkQty(e.target.value === '' ? '' : parseInt(e.target.value, 10))}
                    onBlur={() => setBulkQty(Math.max(12, bulkQty || 12))}
                    aria-label="Cantidad de unidades"
                    className="w-16 rounded-sm border border-black/20 bg-ink py-1 text-center text-sm font-semibold"
                  />
                  <button
                    onClick={() => setBulkQty((bulkQty || 12) + 1)}
                    aria-label="Sumar"
                    className="rounded-full border border-black/20 p-1.5"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {selected && (
              <div className="mt-4 flex items-center justify-between gap-3 rounded-sm bg-panel p-3.5">
                <div className="flex items-center gap-3">
                  <div className="h-14 w-12 shrink-0 overflow-hidden rounded-sm border border-black/10 bg-white">
                    <SmartImage src={product.images[index]} alt={selectedColor} width={160} fit="contain" className="h-full w-full" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.3em] text-mute">Tu pedido</p>
                    <p className="mt-0.5 text-sm font-medium text-pearl">
                      {product.name} × {qty}
                    </p>
                    {selectedColor && (
                      <p className="text-xs text-pearl-deep">Color: {selectedColor}</p>
                    )}
                  </div>
                </div>
                <p className="shrink-0 font-serif text-2xl text-pearl">{total}</p>
              </div>
            )}

            <h2 className="mt-6 text-[11px] uppercase tracking-[0.3em] text-pearl-deep">
              {contactStepNum} · Contacta al vendedor
            </h2>
            <div className="mt-3 hidden lg:block">
              <CTA className="w-full" />
            </div>
            <p className="mt-3 text-xs text-mute">
              Se enviará el reloj, el color seleccionado, la cantidad y la imagen de referencia por WhatsApp.
            </p>
          </div>

          <h2 className="mt-6 text-[11px] uppercase tracking-[0.3em] text-pearl-deep">Especificaciones</h2>
          <dl className="mt-2 divide-y divide-black/10 border-y border-black/10">
            {selectedColor && (
              <div className="grid grid-cols-2 gap-3 py-2.5 text-sm">
                <dt className="text-mute">Color seleccionado</dt>
                <dd className="font-medium text-pearl">{selectedColor}</dd>
              </div>
            )}
            {Object.entries(product.specs).map(([k, v]) => (
              <div key={k} className="grid grid-cols-2 gap-3 py-2.5 text-sm">
                <dt className="text-mute">{k}</dt>
                <dd className="text-pearl">{v}</dd>
              </div>
            ))}
          </dl>

          <button
            onClick={back}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-sm border border-black/20 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] transition hover:border-pearl"
          >
            <ArrowLeft className="h-4 w-4" /> Volver al catálogo
          </button>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-ink/95 p-3 backdrop-blur-md lg:hidden">
        <CTA className="w-full" />
      </div>
    </main>
  )
}
