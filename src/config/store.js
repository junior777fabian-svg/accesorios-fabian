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

export function buildWhatsAppLink({ name, unitPrice, qty, mode, total } = {}) {
  const msg = name
    ? `Hola ${STORE_NAME}, estoy interesado en el siguiente pedido:\n\n` +
      `• Reloj: ${name}\n` +
      `• Cantidad: ${modeLabel(mode, qty)}\n` +
      `• Precio unitario: ${unitPrice}\n` +
      `• Total: ${total}\n\n` +
      `¿Tienen disponibilidad?`
    : `Hola ${STORE_NAME}, quisiera más información sobre sus relojes.`
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`
}
