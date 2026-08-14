<template>
  <div>
    <h4 class="fw-bold mb-4">Ringkasan Harian</h4>
    <div class="row g-3">
      <div class="col-md-4">
        <div class="stat-card text-center">
          <div class="stat-label">Pesanan</div>
          <div class="stat-value">{{ stats.totalOrders }}</div>
        </div>
      </div>
      <div class="col-md-4">
        <div class="stat-card text-center">
          <div class="stat-label">Revenue</div>
          <div class="stat-value" style="font-size:1.2rem">{{ formatRupiah(stats.totalRevenue) }}</div>
        </div>
      </div>
      <div class="col-md-4">
        <div class="stat-card text-center">
          <div class="stat-label">Produk Terjual</div>
          <div class="stat-value">{{ stats.productsSold }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useAnalyticsStore } from '../../stores/analyticsStore'
import { formatRupiah } from '../../utils/formatters'
const analyticsStore = useAnalyticsStore()
const stats = computed(() => analyticsStore.dashboard || { totalOrders: 0, totalRevenue: 0, productsSold: 0 })
onMounted(() => { analyticsStore.fetchDashboard() })
</script>
