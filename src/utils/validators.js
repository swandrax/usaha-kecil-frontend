/**
 * Form validation utilities
 */

export function required(value) {
  if (Array.isArray(value)) return value.length > 0
  if (typeof value === 'string') return value.trim().length > 0
  return value != null
}

export function minLength(value, min) {
  if (!value) return false
  return String(value).trim().length >= min
}

export function maxLength(value, max) {
  if (!value) return true
  return String(value).trim().length <= max
}

export function isEmail(value) {
  if (!value) return false
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

export function isPhone(value) {
  if (!value) return false
  // Indonesian phone format
  return /^(\+62|62|0)8[1-9][0-9]{6,10}$/.test(value.replace(/[\s-]/g, ''))
}

export function isWhatsApp(value) {
  return isPhone(value)
}

export function isPositiveNumber(value) {
  return !isNaN(value) && Number(value) > 0
}

export function minValue(value, min) {
  return !isNaN(value) && Number(value) >= min
}

export function maxValue(value, max) {
  return !isNaN(value) && Number(value) <= max
}

/**
 * Validate form fields and return errors object
 */
export function validateOrderForm(form) {
  const errors = {}

  if (!required(form.customerName)) {
    errors.customerName = 'Nama wajib diisi'
  } else if (!minLength(form.customerName, 3)) {
    errors.customerName = 'Nama minimal 3 karakter'
  }

  if (!required(form.whatsapp)) {
    errors.whatsapp = 'Nomor WhatsApp wajib diisi'
  } else if (!isWhatsApp(form.whatsapp)) {
    errors.whatsapp = 'Format nomor WhatsApp tidak valid'
  }

  if (form.orderType === 'delivery' && !required(form.address)) {
    errors.address = 'Alamat wajib diisi untuk pengiriman'
  }

  if (!required(form.date)) {
    errors.date = 'Tanggal wajib dipilih'
  }

  if (!required(form.paymentMethod)) {
    errors.paymentMethod = 'Metode pembayaran wajib dipilih'
  }

  return errors
}

/**
 * Check if errors object has any errors
 */
export function hasErrors(errors) {
  return Object.keys(errors).length > 0
}

/**
 * Sanitize HTML input to prevent XSS
 */
export function sanitize(input) {
  if (typeof input !== 'string') return input
  const div = document.createElement('div')
  div.textContent = input
  return div.innerHTML
}
