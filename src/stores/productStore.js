import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { productApi } from '../api/productApi'
import { mockProducts, mockCategories, mockDelay, isMockMode } from '../services/mockData'

export const useProductStore = defineStore('product', () => {
  const products = ref([])
  const product = ref(null)
  const categories = ref([])
  const loading = ref(false)
  const error = ref(null)
  const pagination = ref({ page: 1, perPage: 12, total: 0 })
  const filters = ref({ category: '', search: '', sort: 'name', available: null })

  const popularProducts = computed(() =>
    [...products.value].sort((a, b) => (b.sold || 0) - (a.sold || 0)).slice(0, 6)
  )

  async function fetchProducts(params = {}) {
    loading.value = true
    error.value = null
    try {
      if (isMockMode()) {
        await mockDelay(300)
        let filtered = [...mockProducts]
        if (filters.value.search) {
          const q = filters.value.search.toLowerCase()
          filtered = filtered.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q))
        }
        if (filters.value.category) {
          filtered = filtered.filter(p => p.category === filters.value.category)
        }
        if (filters.value.available !== null) {
          filtered = filtered.filter(p => p.available === filters.value.available)
        }
        products.value = filtered
        pagination.value.total = filtered.length
      } else {
        const { data } = await productApi.getAll({ ...filters.value, ...params })
        products.value = data.data || data
        pagination.value = data.pagination || pagination.value
      }
    } catch (err) {
      error.value = 'Gagal memuat produk.'
    } finally {
      loading.value = false
    }
  }

  async function fetchProduct(id) {
    loading.value = true
    error.value = null
    try {
      if (isMockMode()) {
        await mockDelay(200)
        product.value = mockProducts.find(p => p.id === Number(id)) || null
      } else {
        const { data } = await productApi.getById(id)
        product.value = data.data || data
      }
    } catch (err) {
      error.value = 'Gagal memuat detail produk.'
    } finally {
      loading.value = false
    }
  }

  async function fetchCategories() {
    try {
      if (isMockMode()) {
        categories.value = mockCategories
      } else {
        const { data } = await productApi.getCategories()
        categories.value = data.data || data
      }
    } catch {
      categories.value = []
    }
  }

  function setFilter(key, value) {
    filters.value[key] = value
    fetchProducts()
  }

  function resetFilters() {
    filters.value = { category: '', search: '', sort: 'name', available: null }
    fetchProducts()
  }

  return {
    products, product, categories, loading, error, pagination, filters, popularProducts,
    fetchProducts, fetchProduct, fetchCategories, setFilter, resetFilters
  }
})
