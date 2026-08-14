import { defineStore } from 'pinia'
import { ref } from 'vue'
import { paymentApi } from '../api/paymentApi'
import { mockPaymentMethods, mockDelay, isMockMode } from '../services/mockData'

export const usePaymentStore = defineStore('payment', () => {
  const methods = ref([])
  const currentPayment = ref(null)
  const loading = ref(false)
  const error = ref(null)

  async function fetchMethods() {
    try {
      if (isMockMode()) {
        await mockDelay(200)
        methods.value = mockPaymentMethods
      } else {
        const { data } = await paymentApi.getMethods()
        methods.value = data.data || data
      }
    } catch {
      methods.value = mockPaymentMethods // fallback
    }
  }

  async function createPayment(data) {
    loading.value = true
    error.value = null
    try {
      const res = await paymentApi.create(data)
      currentPayment.value = res.data
      return res.data
    } catch (err) {
      error.value = 'Gagal membuat pembayaran.'
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    methods, currentPayment, loading, error,
    fetchMethods, createPayment
  }
})
