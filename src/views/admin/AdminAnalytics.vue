<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h4 class="fw-bold mb-0">Analitik Penjualan</h4>
      <button class="btn btn-outline-success" @click="exportToCSV">
        <i class="bi bi-file-earmark-excel me-2"></i>Export CSV
      </button>
    </div>
    <div class="row g-3">
      <div class="col-lg-8">
        <div class="card p-4">
          <h6 class="fw-bold mb-3">Tren Penjualan</h6>
          <div style="height:350px">
            <Line v-if="chartData" :data="chartData" :options="lineOptions" />
          </div>
        </div>
      </div>
      <div class="col-lg-4">
        <div class="card p-4">
          <h6 class="fw-bold mb-3">Produk Terlaris</h6>
          <div style="height:350px">
            <Doughnut v-if="donutData" :data="donutData" :options="donutOptions" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { Line, Doughnut } from 'vue-chartjs'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Title, Tooltip, Legend, Filler } from 'chart.js'
import { useAnalyticsStore } from '../../stores/analyticsStore'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Title, Tooltip, Legend, Filler)
const analyticsStore = useAnalyticsStore()

const chartData = computed(() => {
  const data = analyticsStore.salesPerDay
  if (!data?.length) return null
  return {
    labels: data.map(d => d.date.split('-').slice(1).join('/')),
    datasets: [{
      label: 'Revenue',
      data: data.map(d => d.total),
      borderColor: '#E8751A',
      backgroundColor: 'rgba(232,117,26,0.1)',
      fill: true,
      tension: 0.4
    }]
  }
})

const donutData = computed(() => {
  const top = analyticsStore.topProducts
  if (!top?.length) return null
  return {
    labels: top.map(p => p.name),
    datasets: [{
      data: top.map(p => p.sold),
      backgroundColor: ['#E8751A', '#F5A623', '#43A047', '#1E88E5', '#8D6E63']
    }]
  }
})

const lineOptions = { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
const donutOptions = { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }

function exportToCSV() {
  const data = analyticsStore.salesPerDay
  if (!data || data.length === 0) return alert('Tidak ada data untuk di-export.')

  // Header
  let csvContent = "data:text/csv;charset=utf-8,"
  csvContent += "Tanggal,Total Penjualan\n"

  // Data rows
  data.forEach(row => {
    csvContent += `${row.date},${row.total}\n`
  })

  // Trigger download
  const encodedUri = encodeURI(csvContent)
  const link = document.createElement("a")
  link.setAttribute("href", encodedUri)
  link.setAttribute("download", "laporan_penjualan_ukk.csv")
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

onMounted(() => { analyticsStore.fetchDashboard() })
</script>
