import { Link } from 'react-router-dom'
import SmartImage from './SmartImage.jsx'
import { formatPrice } from '../data/products.js'

export default function ProductCard({ product }) {
  const to = `/reloj/${product.id}`
  const colorCount = Array.isArray(product.imageColors) ? product.imageColors.length : 1
  return (
    <article className="group flex flex-col">
      <Link
        to={to}
        className="relative block overflow-hidden rounded-sm border border-black/[0.07] bg-white shadow-sm transition duration-300 group-hover:border-pearl-deep/40 group-hover:shadow-md"
        aria-label={`Ver detalle de ${product.name}`}
      >
        <SmartImage src={product.images[0]} alt={product.name} width={480} fit="contain" className="aspect-[4/5]" />
        {product.badge && (
          <span className="absolute left-2.5 top-2.5 bg-ink/90 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-pearl shadow-sm backdrop-blur">
            {product.badge}
          </span>
        )}
        {colorCount > 1 && (
          <span className="absolute bottom-2.5 right-2.5 rounded-full border border-black/10 bg-white/95 px-2.5 py-0.5 text-[10px] font-medium text-pearl-dim shadow-sm">
            {colorCount} colores
          </span>
        )}
      </Link>
      <div className="pt-3.5 text-center">
        <p className="text-[10px] uppercase tracking-[0.28em] text-mute">{product.brand}</p>
        <Link to={to}>
          <h3 className="mt-1 font-serif text-base leading-snug text-pearl transition group-hover:text-pearl-deep sm:text-lg">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1 text-sm font-medium text-pearl-dim">
          {formatPrice(product.price)}
          {product.oldPrice && <span className="ml-2 text-xs font-normal text-mute line-through">{formatPrice(product.oldPrice)}</span>}
        </p>
        <Link
          to={to}
          className="mt-2.5 inline-block border-b border-pearl-deep/60 pb-0.5 text-[11px] font-medium uppercase tracking-[0.22em] text-pearl transition hover:border-pearl-deep hover:text-pearl-deep"
        >
          Elegir modelo
        </Link>
      </div>
    </article>
  )
}
