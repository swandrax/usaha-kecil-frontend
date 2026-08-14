import api from './axios'

export const paymentApi = {
  create(data) {
    return api.post('/payments/create', data)
  },

  getById(id) {
    return api.get(`/payments/${id}`)
  },

  getMethods() {
    return api.get('/payments/methods')
  },

  confirm(id, data) {
    return api.post(`/payments/${id}/confirm`, data)
  },

  getAll(params = {}) {
    return api.get('/payments', { params })
  }
}
