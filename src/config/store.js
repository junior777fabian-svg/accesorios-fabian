import { getWhatsAppPreviewImageUrl } from '../data/products.js'

// Configuración central de la tienda. Cambia aquí el número de WhatsApp.
export const STORE_NAME = 'Accesorios Fabian'
export const WHATSAPP_NUMBER = '51940571350' // código de país + número, sin + ni espacios

// Modalidades de compra
export const PURCHASE_MODES = [
  { id: 'unidad', label: 'Por unidad', hint: '1 reloj', qty: 1 },
  { id: 'media-docena', label: 'Media docena', hint: '6 relojes', qty: 6 },
  { id: 'mayor', label: 'Más de 12', hint: 'Por mayor', qty: 12, min: 12 },
]

export function modeLabel(mode, qty) {
  if (mode === 'unidad') return '1 unidad'
  if (mode === 'media-docena') return '6 unidades (media docena)'
  return `${qty} unidades (por mayor)`
}

export function buildWhatsAppLink({
  id,
  name,
  color,
  imageIndex = 0,
  imageUrl = '',
  unitPrice,
  qty,
  mode,
  total,
} = {}) {
  if (!name) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      `Hola ${STORE_NAME}, quisiera más información sobre sus relojes.`,
    )}`
  }

  const origin = typeof window !== 'undefined' ? window.location.origin : ''
  const isPublicSite = origin.startsWith('https://')
  const qtyText = modeLabel(mode, qty)

  let refUrl = ''
  if (isPublicSite && id) {
    const params = new URLSearchParams({
      i: String(imageIndex),
      c: color || '',
      q: qtyText,
      t: total || '',
    })
    refUrl = `${origin}/r/${encodeURIComponent(id)}?${params.toString()}`
  } else if (imageUrl) {
    refUrl = getWhatsAppPreviewImageUrl(imageUrl, origin)
  }

  const lines = [
    `Hola ${STORE_NAME}, estoy interesado en el siguiente pedido:`,
    '',
    `• Reloj: ${name}`,
    color ? `• Color: ${color}` : null,
    `• Cantidad: ${qtyText}`,
    `• Precio unitario: ${unitPrice}`,
    `• Total: ${total}`,
    '',
    '¿Tienen disponibilidad?',
    refUrl ? `Imagen de referencia: ${refUrl}` : null,
  ].filter((line) => line !== null)

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`
}
