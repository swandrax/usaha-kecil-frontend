import { defineStore } from 'pinia'
import { ref } from 'vue'
import { orderApi } from '../api/orderApi'
import { mockDelay, isMockMode } from '../services/mockData'
import { generateId } from '../utils/formatters'
import { playTingSound } from '../utils/audio'

export const useOrderStore = defineStore('order', () => {
  const orders = ref([])
  const currentOrder = ref(null)
  const loading = ref(false)
  const error = ref(null)

  async function createOrder(orderData) {
    loading.value = true
    error.value = null
    try {
      if (isMockMode()) {
        await mockDelay(600)
        const newOrder = {
          id: generateId(),
          ...orderData,
          status: 'ORDER_CREATED',
          createdAt: new Date().toISOString()
        }
        currentOrder.value = newOrder
        orders.value.unshift(newOrder) // Add to list so cashier can see it
        playTingSound() // Alert cashier/user
        return newOrder
      } else {
        const { data } = await orderApi.create(orderData)
        currentOrder.value = data.data || data
        playTingSound()
        return currentOrder.value
      }
    } catch (err) {
      error.value = err.response?.data?.message || 'Gagal membuat pesanan.'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function fetchOrders(params = {}) {
    loading.value = true
    error.value = null
    try {
      if (isMockMode()) {
        await mockDelay(300)
        // If empty, seed with some dummy if needed, else keep current state
      } else {
        const { data } = await orderApi.getAll(params)
        orders.value = data.data || data
      }
    } catch (err) {
      error.value = 'Gagal memuat daftar pesanan.'
    } finally {
      loading.value = false
    }
  }

  async function fetchOrder(id) {
    loading.value = true
    error.value = null
    try {
      if (isMockMode()) {
        await mockDelay(200)
        currentOrder.value = orders.value.find(o => o.id === id) || null
      } else {
        const { data } = await orderApi.getById(id)
        currentOrder.value = data.data || data
      }
    } catch (err) {
      error.value = 'Gagal memuat detail pesanan.'
    } finally {
      loading.value = false
    }
  }

  async function updateOrderStatus(id, status) {
    loading.value = true
    try {
      if (isMockMode()) {
        await mockDelay(300)
        const order = orders.value.find(o => o.id === id)
        if (order) order.status = status
        if (currentOrder.value?.id === id) currentOrder.value.status = status
      } else {
        await orderApi.updateStatus(id, status)
        if (currentOrder.value?.id === id) currentOrder.value.status = status
      }
    } catch (err) {
      error.value = 'Gagal mengupdate status pesanan.'
    } finally {
      loading.value = false
    }
  }

  return {
    orders, currentOrder, loading, error,
    createOrder, fetchOrders, fetchOrder, updateOrderStatus
  }
})
