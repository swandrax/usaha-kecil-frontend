import { defineStore } from 'pinia'
import { ref } from 'vue'
import { bundleApi } from '../api/bundleApi'
import { mockBundles, mockDelay, isMockMode } from '../services/mockData'

export const useRamadanStore = defineStore('ramadan', () => {
  const packages = ref([])
  const loading = ref(false)
  const error = ref(null)

  async function fetchPackages() {
    loading.value = true
    try {
      if (isMockMode()) {
        await mockDelay(300)
        packages.value = mockBundles.filter(b => b.category === 'ramadan')
      } else {
        const { data } = await bundleApi.getRamadanPackages()
        packages.value = data.data || data
      }
    } catch {
      error.value = 'Gagal memuat paket Ramadan.'
    } finally {
      loading.value = false
    }
  }

  return { packages, loading, error, fetchPackages }
})
