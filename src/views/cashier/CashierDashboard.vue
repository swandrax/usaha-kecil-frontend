<template>
  <div class="cashier-dashboard">
    <h4 class="fw-bold mb-4">Dashboard Kasir</h4>

    <!-- Quick Stats -->
    <div class="row g-3 mb-4">
      <div class="col-md-3 col-6">
        <div class="stat-card">
          <div class="stat-label">Pesanan Hari Ini</div>
          <div class="stat-value">{{ stats.totalOrders }}</div>
        </div>
      </div>
      <div class="col-md-3 col-6">
        <div class="stat-card">
          <div class="stat-label">Pesanan Pending</div>
          <div class="stat-value text-warning">{{ stats.ordersPending }}</div>
        </div>
      </div>
      <div class="col-md-3 col-6">
        <div class="stat-card">
          <div class="stat-label">Pesanan Selesai</div>
          <div class="stat-value text-success">{{ stats.ordersCompleted }}</div>
        </div>
      </div>
      <div class="col-md-3 col-6">
        <div class="stat-card">
          <div class="stat-label">Revenue Hari Ini</div>
          <div class="stat-value" style="font-size:1.2rem">{{ formatRupiah(stats.totalRevenue) }}</div>
        </div>
      </div>
    </div>

    <!-- Recent Orders -->
    <div class="card p-4 mb-4">
      <h6 class="fw-bold mb-3"><i class="bi bi-clock-history me-2"></i>Pesanan Terbaru</h6>
      <p class="text-muted small">Pesanan akan muncul secara realtime ketika backend terhubung.</p>
      <div class="text-center py-3">
        <span class="badge bg-light text-muted px-3 py-2">
          <i class="bi bi-wifi me-1"></i>Menunggu koneksi API / WebSocket...
        </span>
      </div>
    </div>

    <!-- Quick Actions -->
    <div class="card p-4">
      <h6 class="fw-bold mb-3"><i class="bi bi-lightning-fill me-2 text-warning"></i>Aksi Cepat</h6>
      <div class="d-flex flex-wrap gap-2">
        <router-link to="/cashier/orders" class="btn btn-outline-primary">
          <i class="bi bi-receipt me-2"></i>Lihat Semua Pesanan
        </router-link>
        <router-link to="/cashier/products" class="btn btn-outline-primary">
          <i class="bi bi-box-seam me-2"></i>Cek Stok Produk
        </router-link>
        <router-link to="/cashier/ai" class="btn btn-outline-primary">
          <i class="bi bi-robot me-2"></i>AI Assistant
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useAnalyticsStore } from '../../stores/analyticsStore'
import { formatRupiah } from '../../utils/formatters'

const analyticsStore = useAnalyticsStore()
const stats = computed(() => analyticsStore.dashboard || {
  totalOrders: 0, totalRevenue: 0, ordersPending: 0, ordersCompleted: 0
})

onMounted(() => { analyticsStore.fetchDashboard() })
</script>
