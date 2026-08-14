import api from './axios'

export const productApi = {
  getAll(params = {}) {
    return api.get('/products', { params })
  },

  getById(id) {
    return api.get(`/products/${id}`)
  },

  getCategories() {
    return api.get('/products/categories')
  },

  getPopular(limit = 6) {
    return api.get('/products/popular', { params: { limit } })
  },

  create(data) {
    return api.post('/products', data)
  },

  update(id, data) {
    return api.put(`/products/${id}`, data)
  },

  delete(id) {
    return api.delete(`/products/${id}`)
  },

  restore(id) {
    return api.post(`/products/${id}/restore`)
  },

  toggleAvailability(id) {
    return api.patch(`/products/${id}/availability`)
  },

  bulkAction(action, ids) {
    return api.post('/products/bulk', { action, ids })
  }
}
