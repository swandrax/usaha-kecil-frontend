/**
 * Formatting utilities
 */

/**
 * Format number to Indonesian Rupiah
 */
export function formatRupiah(amount) {
  if (amount == null) return 'Rp 0'
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(amount)
}

/**
 * Format date to Indonesian locale
 */
export function formatDate(dateStr) {
  if (!dateStr) return '-'
  return new Date(dateStr).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
}

/**
 * Format date and time
 */
export function formatDateTime(dateStr) {
  if (!dateStr) return '-'
  return new Date(dateStr).toLocaleString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

/**
 * Format time only
 */
export function formatTime(dateStr) {
  if (!dateStr) return '-'
  return new Date(dateStr).toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit'
  })
}

/**
 * Format order status to display text
 */
export function formatOrderStatus(status) {
  const statusMap = {
    PENDING: 'Menunggu',
    CONFIRMED: 'Dikonfirmasi',
    PAID: 'Dibayar',
    PREPARING: 'Diproses',
    READY: 'Siap',
    COMPLETED: 'Selesai',
    CANCELLED: 'Dibatalkan',
    ORDER_CREATED: 'Order Dibuat',
    WAITING_CONFIRMATION: 'Menunggu Konfirmasi',
    PROCESSING: 'Diproses'
  }
  return statusMap[status] || status
}

/**
 * Get status badge CSS class
 */
export function getStatusBadgeClass(status) {
  const classMap = {
    PENDING: 'badge-pending',
    CONFIRMED: 'badge-confirmed',
    PAID: 'badge-paid',
    PREPARING: 'badge-preparing',
    READY: 'badge-ready',
    COMPLETED: 'badge-completed',
    CANCELLED: 'badge-cancelled',
    ORDER_CREATED: 'badge-pending',
    WAITING_CONFIRMATION: 'badge-pending',
    PROCESSING: 'badge-preparing'
  }
  return classMap[status] || 'badge-pending'
}

/**
 * Truncate text
 */
export function truncateText(text, maxLength = 100) {
  if (!text || text.length <= maxLength) return text
  return text.substring(0, maxLength) + '...'
}

/**
 * Generate unique ID
 */
export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 8)
}
