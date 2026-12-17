import { products, formatPrice, getWhatsAppPreviewImageUrl } from '../src/data/products.js'

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export default function handler(req, res) {
  const { id = '', i = '0', c = '', q = '', t = '' } = req.query || {}
  const proto = (req.headers['x-forwarded-proto'] || 'https').split(',')[0].trim()
  const host = (req.headers['x-forwarded-host'] || req.headers.host || '').split(',')[0].trim()
  const origin = host ? `${proto}://${host}` : ''

  const product = products.find((p) => p.id === id)
  if (!product) {
    res.setHeader('Location', '/')
    return res.status(302).end()
  }

  const idx = Math.max(0, Math.min(product.images.length - 1, parseInt(i, 10) || 0))
  const selectedColor =
    c || (Array.isArray(product.imageColors) ? product.imageColors[idx] : product.color) || ''
  const ogImage = getWhatsAppPreviewImageUrl(product.images[idx], origin)

  const title = selectedColor ? `${product.name} · Color: ${selectedColor}` : product.name
  const description =
    q && t
      ? `Pedido: ${q} · Total: ${t} — Accesorios Fabian`
      : `${formatPrice(product.price)} c/u — Accesorios Fabian`

  const targetPath = `/reloj/${encodeURIComponent(product.id)}?i=${idx}`
  const canonicalUrl = origin ? `${origin}${req.url}` : targetPath

  const html = `<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Accesorios Fabian" />
    <meta property="og:locale" content="es_PE" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:image" content="${escapeHtml(ogImage)}" />
    <meta property="og:image:secure_url" content="${escapeHtml(ogImage)}" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="720" />
    <meta property="og:image:height" content="720" />
    <meta property="og:image:alt" content="${escapeHtml(title)}" />
    <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${escapeHtml(ogImage)}" />
    <script>window.location.replace(${JSON.stringify(targetPath)});</script>
  </head>
  <body style="font-family:sans-serif;background:#FBF9F5;color:#26221F;text-align:center;padding:40px;">
    <p>Abriendo <strong>${escapeHtml(title)}</strong>…</p>
    <p><a href="${escapeHtml(targetPath)}" style="color:#8A6B3F;">Continuar al catálogo</a></p>
  </body>
</html>`

  res.setHeader('Content-Type', 'text/html; charset=utf-8')
  res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=86400')
  return res.status(200).send(html)
}
