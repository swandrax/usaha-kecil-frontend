import api from './axios'

export const orderApi = {
  getAll(params = {}) {
    return api.get('/orders', { params })
  },

  getById(id) {
    return api.get(`/orders/${id}`)
  },

  create(data) {
    return api.post('/orders', data)
  },

  updateStatus(id, status) {
    return api.patch(`/orders/${id}/status`, { status })
  },

  cancel(id, reason) {
    return api.post(`/orders/${id}/cancel`, { reason })
  },

  getMyOrders(params = {}) {
    return api.get('/orders/my', { params })
  },

  getDailySummary(date) {
    return api.get('/orders/summary/daily', { params: { date } })
  },

  getRamadanOrders(params = {}) {
    return api.get('/orders/ramadan', { params })
  }
}
