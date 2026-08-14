import api from './axios'

export const bundleApi = {
  getAll(params = {}) {
    return api.get('/bundles', { params })
  },

  getById(id) {
    return api.get(`/bundles/${id}`)
  },

  create(data) {
    return api.post('/bundles', data)
  },

  update(id, data) {
    return api.put(`/bundles/${id}`, data)
  },

  delete(id) {
    return api.delete(`/bundles/${id}`)
  },

  getRamadanPackages() {
    return api.get('/bundles/ramadan')
  }
}
