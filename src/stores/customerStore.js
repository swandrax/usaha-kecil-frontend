import { defineStore } from 'pinia'
import { ref } from 'vue'
import { customerApi } from '../api/customerApi'

export const useCustomerStore = defineStore('customer', () => {
  const customers = ref([])
  const currentCustomer = ref(null)
  const loading = ref(false)
  const error = ref(null)

  async function fetchCustomers(params = {}) {
    loading.value = true
    try {
      const { data } = await customerApi.getAll(params)
      customers.value = data.data || data
    } catch {
      error.value = 'Gagal memuat data customer.'
    } finally {
      loading.value = false
    }
  }

  async function fetchCustomer(id) {
    loading.value = true
    try {
      const { data } = await customerApi.getById(id)
      currentCustomer.value = data.data || data
    } catch {
      error.value = 'Gagal memuat detail customer.'
    } finally {
      loading.value = false
    }
  }

  return {
    customers, currentCustomer, loading, error,
    fetchCustomers, fetchCustomer
  }
})
