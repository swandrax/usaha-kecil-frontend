<template>
  <div class="admin-dashboard">
    <h4 class="fw-bold mb-4">Dashboard Admin</h4>

    <div v-if="analyticsStore.loading" class="text-center py-5">
      <div class="spinner-border text-warning"></div>
    </div>

    <template v-else>
      <!-- Stat Cards -->
      <div class="row g-3 mb-4">
        <div class="col-md-3 col-6">
          <div class="stat-card">
            <div class="d-flex justify-content-between align-items-start">
              <div>
                <div class="stat-label">Total Pesanan</div>
                <div class="stat-value">{{ stats.totalOrders }}</div>
              </div>
              <div class="stat-icon" style="background:rgba(232,117,26,0.1);color:var(--ukk-orange)">
                <i class="bi bi-receipt"></i>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-3 col-6">
          <div class="stat-card">
            <div class="d-flex justify-content-between align-items-start">
              <div>
                <div class="stat-label">Total Revenue</div>
                <div class="stat-value" style="font-size:1.3rem">{{ formatRupiah(stats.totalRevenue) }}</div>
              </div>
              <div class="stat-icon" style="background:rgba(67,160,71,0.1);color:var(--ukk-green)">
                <i class="bi bi-cash-stack"></i>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-3 col-6">
          <div class="stat-card">
            <div class="d-flex justify-content-between align-items-start">
              <div>
                <div class="stat-label">Total Customer</div>
                <div class="stat-value">{{ stats.totalCustomers }}</div>
              </div>
              <div class="stat-icon" style="background:rgba(30,136,229,0.1);color:var(--ukk-info)">
                <i class="bi bi-people-fill"></i>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-3 col-6">
          <div class="stat-card">
            <div class="d-flex justify-content-between align-items-start">
              <div>
                <div class="stat-label">Produk Terjual</div>
                <div class="stat-value">{{ stats.productsSold }}</div>
              </div>
              <div class="stat-icon" style="background:rgba(249,168,37,0.1);color:var(--ukk-amber)">
                <i class="bi bi-box-seam-fill"></i>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Charts Row -->
      <div class="row g-3 mb-4">
        <div class="col-lg-8">
          <div class="card p-4">
            <h6 class="fw-bold mb-3">Penjualan per Hari</h6>
            <div style="height:300px">
              <Bar v-if="salesChartData" :data="salesChartData" :options="chartOptions" />
            </div>
          </div>
        </div>
        <div class="col-lg-4">
          <div class="card p-4">
            <h6 class="fw-bold mb-3">Produk Terlaris</h6>
            <div v-for="(p, i) in stats.topProducts" :key="p.name" class="d-flex justify-content-between align-items-center mb-3">
              <div class="d-flex align-items-center gap-2">
                <span class="badge rounded-pill" :style="`background:${topColors[i]};color:white`">{{ i + 1 }}</span>
                <span class="fw-semibold small">{{ p.name }}</span>
              </div>
              <span class="small text-muted">{{ p.sold }} pcs</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Order Status Overview -->
      <div class="row g-3">
        <div class="col-md-4">
          <div class="stat-card text-center">
            <div class="stat-label">Pesanan Pending</div>
            <div class="stat-value text-warning">{{ stats.ordersPending }}</div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="stat-card text-center">
            <div class="stat-label">Pesanan Selesai</div>
            <div class="stat-value text-success">{{ stats.ordersCompleted }}</div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="stat-card text-center">
            <div class="stat-label">Rata-rata Order</div>
            <div class="stat-value" style="font-size:1.3rem">{{ formatRupiah(stats.averageOrderValue) }}</div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { Bar } from 'vue-chartjs'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js'
import { useAnalyticsStore } from '../../stores/analyticsStore'
import { formatRupiah } from '../../utils/formatters'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

const analyticsStore = useAnalyticsStore()

const stats = computed(() => analyticsStore.dashboard || {
  totalOrders: 0, totalRevenue: 0, totalCustomers: 0, productsSold: 0,
  averageOrderValue: 0, ordersPending: 0, ordersCompleted: 0, topProducts: []
})

const topColors = ['#E8751A', '#F5A623', '#43A047', '#1E88E5', '#8D6E63']

const salesChartData = computed(() => {
  const data = analyticsStore.salesPerDay
  if (!data?.length) return null
  return {
    labels: data.map(d => d.date.split('-').slice(1).join('/')),
    datasets: [{
      label: 'Penjualan (Rp)',
      data: data.map(d => d.total),
      backgroundColor: 'rgba(232, 117, 26, 0.6)',
      borderColor: '#E8751A',
      borderWidth: 1,
      borderRadius: 6
    }]
  }
})

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      callbacks: {
        label: (ctx) => `Rp ${ctx.raw.toLocaleString('id-ID')}`
      }
    }
  },
  scales: {
    y: {
      beginAtZero: true,
      ticks: {
        callback: (val) => `${(val / 1000).toFixed(0)}K`
      }
    }
  }
}

onMounted(() => { analyticsStore.fetchDashboard() })
</script>
