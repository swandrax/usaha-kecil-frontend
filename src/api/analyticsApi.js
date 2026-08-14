import api from './axios'

export const analyticsApi = {
  getDashboard(params = {}) {
    return api.get('/analytics/dashboard', { params })
  },

  getSalesPerDay(params = {}) {
    return api.get('/analytics/sales-per-day', { params })
  },

  getOrderTrend(params = {}) {
    return api.get('/analytics/order-trend', { params })
  },

  getTopProducts(params = {}) {
    return api.get('/analytics/top-products', { params })
  },

  getRevenue(params = {}) {
    return api.get('/analytics/revenue', { params })
  },

  getRamadanTrend(params = {}) {
    return api.get('/analytics/ramadan-trend', { params })
  }
}
