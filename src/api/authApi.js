import api from './axios'

export const authApi = {
  login(credentials) {
    return api.post('/auth/login', credentials)
  },

  register(data) {
    return api.post('/auth/register', data)
  },

  logout() {
    return api.post('/auth/logout')
  },

  forgotPassword(email) {
    return api.post('/auth/forgot-password', { email })
  },

  resetPassword(data) {
    return api.post('/auth/reset-password', data)
  },

  verifyEmail(token) {
    return api.post('/auth/verify-email', { token })
  },

  me() {
    return api.get('/auth/me')
  },

  refreshToken() {
    return api.post('/auth/refresh')
  }
}
