import { useEffect, useRef, useState } from 'react'
import { getOptimizedImageUrl } from '../data/products.js'

export default function SmartImage({ src, alt, width = 800, className = '', eager = false, fit = 'cover' }) {
  const optimizedSrc = getOptimizedImageUrl(src, width)
  const imgRef = useRef(null)
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    setFailed(false)
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true)
    } else {
      setLoaded(false)
    }
  }, [optimizedSrc])

  return (
    <div className={`relative overflow-hidden bg-white ${className}`}>
      {!loaded && !failed && <div className="skeleton absolute inset-0" aria-hidden="true" />}
      {failed ? (
        <div className="absolute inset-0 flex items-center justify-center text-xs text-mute">Imagen no disponible</div>
      ) : (
        <img
          ref={imgRef}
          src={optimizedSrc}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`h-full w-full ${fit === 'contain' ? 'object-contain p-2.5' : 'object-cover'} transition duration-700 group-hover:scale-[1.04] ${loaded ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
    </div>
  )
}
