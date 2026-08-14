import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authApi } from '../api/authApi'

export const useAuthStore = defineStore('auth', () => {
  // State
  const user = ref(null)
  const token = ref(null)
  const loading = ref(false)
  const error = ref(null)

  // Getters
  const isAuthenticated = computed(() => !!token.value)
  const isAdmin = computed(() => user.value?.role === 'ADMIN')
  const isCashier = computed(() => user.value?.role === 'CASHIER' || user.value?.role === 'ADMIN')
  const isCustomer = computed(() => user.value?.role === 'CUSTOMER')
  const userRole = computed(() => user.value?.role || null)
  const userName = computed(() => user.value?.name || '')

  // Actions
  function initAuth() {
    const savedToken = localStorage.getItem('auth_token')
    const savedUser = localStorage.getItem('user')
    if (savedToken) {
      token.value = savedToken
      try {
        user.value = savedUser ? JSON.parse(savedUser) : null
      } catch {
        user.value = null
      }
    }
  }

  async function login(credentials) {
    loading.value = true
    error.value = null
    try {
      const { data } = await authApi.login(credentials)
      token.value = data.access_token
      user.value = data.user
      localStorage.setItem('auth_token', data.access_token)
      if (data.refresh_token) {
        localStorage.setItem('refresh_token', data.refresh_token)
      }
      localStorage.setItem('user', JSON.stringify(data.user))
      return data
    } catch (err) {
      error.value = err.response?.data?.message || 'Login gagal. Periksa email dan password.'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function register(data) {
    loading.value = true
    error.value = null
    try {
      const res = await authApi.register(data)
      return res.data
    } catch (err) {
      error.value = err.response?.data?.message || 'Registrasi gagal.'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function logout() {
    try {
      await authApi.logout()
    } catch {
      // continue even if API fails
    }
    token.value = null
    user.value = null
    localStorage.removeItem('auth_token')
    localStorage.removeItem('refresh_token')
    localStorage.removeItem('user')
  }

  async function forgotPassword(email) {
    loading.value = true
    error.value = null
    try {
      const { data } = await authApi.forgotPassword(email)
      return data
    } catch (err) {
      error.value = err.response?.data?.message || 'Gagal mengirim email reset password.'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function fetchUser() {
    try {
      const { data } = await authApi.me()
      user.value = data.user || data
      localStorage.setItem('user', JSON.stringify(user.value))
    } catch {
      // Token invalid
      await logout()
    }
  }

  function clearError() {
    error.value = null
  }

  return {
    user, token, loading, error,
    isAuthenticated, isAdmin, isCashier, isCustomer, userRole, userName,
    initAuth, login, register, logout, forgotPassword, fetchUser, clearError
  }
})
