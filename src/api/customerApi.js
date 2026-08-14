import api from './axios'

export const customerApi = {
  getAll(params = {}) {
    return api.get('/customers', { params })
  },

  getById(id) {
    return api.get(`/customers/${id}`)
  },

  update(id, data) {
    return api.put(`/customers/${id}`, data)
  },

  getProfile() {
    return api.get('/customers/profile')
  },

  updateProfile(data) {
    return api.put('/customers/profile', data)
  }
}
