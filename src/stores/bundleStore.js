import { defineStore } from 'pinia'
import { ref } from 'vue'
import { bundleApi } from '../api/bundleApi'
import { mockBundles, mockDelay, isMockMode } from '../services/mockData'

export const useBundleStore = defineStore('bundle', () => {
  const bundles = ref([])
  const currentBundle = ref(null)
  const loading = ref(false)
  const error = ref(null)

  async function fetchBundles() {
    loading.value = true
    try {
      if (isMockMode()) {
        await mockDelay(300)
        bundles.value = mockBundles
      } else {
        const { data } = await bundleApi.getAll()
        bundles.value = data.data || data
      }
    } catch {
      error.value = 'Gagal memuat paket.'
    } finally {
      loading.value = false
    }
  }

  async function fetchRamadanPackages() {
    loading.value = true
    try {
      if (isMockMode()) {
        await mockDelay(300)
        bundles.value = mockBundles.filter(b => b.category === 'ramadan')
      } else {
        const { data } = await bundleApi.getRamadanPackages()
        bundles.value = data.data || data
      }
    } catch {
      error.value = 'Gagal memuat paket Ramadan.'
    } finally {
      loading.value = false
    }
  }

  return {
    bundles, currentBundle, loading, error,
    fetchBundles, fetchRamadanPackages
  }
})
