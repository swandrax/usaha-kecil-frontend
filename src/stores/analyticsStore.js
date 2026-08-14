import { defineStore } from 'pinia'
import { ref } from 'vue'
import { analyticsApi } from '../api/analyticsApi'
import { mockAnalytics, mockDelay, isMockMode } from '../services/mockData'

export const useAnalyticsStore = defineStore('analytics', () => {
  const dashboard = ref(null)
  const salesPerDay = ref([])
  const topProducts = ref([])
  const loading = ref(false)

  async function fetchDashboard() {
    loading.value = true
    try {
      if (isMockMode()) {
        await mockDelay(400)
        dashboard.value = mockAnalytics
        salesPerDay.value = mockAnalytics.salesPerDay
        topProducts.value = mockAnalytics.topProducts
      } else {
        const { data } = await analyticsApi.getDashboard()
        dashboard.value = data.data || data
        salesPerDay.value = data.salesPerDay || []
        topProducts.value = data.topProducts || []
      }
    } catch {
      dashboard.value = null
    } finally {
      loading.value = false
    }
  }

  return {
    dashboard, salesPerDay, topProducts, loading,
    fetchDashboard
  }
})
