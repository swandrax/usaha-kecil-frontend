/**
 * WhatsApp utility for generating order links
 */

const WHATSAPP_PRIMARY = import.meta.env.VITE_WHATSAPP_PRIMARY || '+6287782380077'
const WHATSAPP_SECONDARY = import.meta.env.VITE_WHATSAPP_SECONDARY || '+6287872004448'

/**
 * Get WhatsApp number by type
 */
export function getWhatsAppNumber(type = 'primary') {
  const num = type === 'secondary' ? WHATSAPP_SECONDARY : WHATSAPP_PRIMARY
  return num.replace(/[^0-9]/g, '')
}

/**
 * Format currency to Indonesian Rupiah
 */
function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(amount)
}

/**
 * Generate WhatsApp order message
 */
export function generateWhatsAppOrderMessage(order) {
  const items = (order.items || [])
    .map(item => `- ${item.name} x${item.quantity} = ${formatRupiah(item.subtotal || item.price * item.quantity)}`)
    .join('\n')

  const message = `Halo, saya ingin melakukan pemesanan.

*Nama:* ${order.customerName || '-'}
*No. WhatsApp:* ${order.whatsapp || '-'}
*Produk:*
${items}

*Total:* ${formatRupiah(order.total || 0)}
*Metode Pembayaran:* ${order.paymentMethod || '-'}
*Jenis Order:* ${order.orderType || '-'}
*Tanggal:* ${order.date || '-'}
*Waktu:* ${order.time || '-'}
*Alamat:* ${order.address || '-'}
*Catatan:* ${order.notes || '-'}

Mohon konfirmasi ketersediaan pesanan. Terima kasih! 🙏`

  return message
}

/**
 * Generate full WhatsApp link with order message
 */
export function generateWhatsAppOrderLink(order, type = 'primary') {
  const phone = getWhatsAppNumber(type)
  const message = generateWhatsAppOrderMessage(order)
  const encoded = encodeURIComponent(message)
  return `https://wa.me/${phone}?text=${encoded}`
}

/**
 * Generate simple WhatsApp chat link
 */
export function generateWhatsAppLink(text = '', type = 'primary') {
  const phone = getWhatsAppNumber(type)
  const encoded = encodeURIComponent(text)
  return `https://wa.me/${phone}?text=${encoded}`
}
