<template>
  <div>
    <h4 class="fw-bold mb-4">Kelola Pesanan</h4>
    <div class="card p-4">
      <div class="d-flex flex-wrap gap-2 mb-4">
        <button v-for="s in statuses" :key="s.value" class="btn btn-sm" :class="selectedStatus === s.value ? 'btn-primary' : 'btn-outline-secondary'" @click="selectedStatus = s.value">
          {{ s.label }}
        </button>
      </div>
      <div class="table-responsive">
        <table class="table table-hover align-middle">
          <thead class="table-light">
            <tr>
              <th>ID</th><th>Customer</th><th>Total</th><th>Status</th><th>Tanggal</th><th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="orderStore.orders.length === 0">
              <td colspan="6" class="text-center text-muted py-4">Belum ada pesanan</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useOrderStore } from '../../stores/orderStore'

const orderStore = useOrderStore()
const selectedStatus = ref('')
const statuses = [
  { value: '', label: 'Semua' },
  { value: 'PENDING', label: 'Pending' },
  { value: 'CONFIRMED', label: 'Dikonfirmasi' },
  { value: 'PAID', label: 'Dibayar' },
  { value: 'PREPARING', label: 'Diproses' },
  { value: 'READY', label: 'Siap' },
  { value: 'COMPLETED', label: 'Selesai' },
  { value: 'CANCELLED', label: 'Dibatalkan' }
]

onMounted(() => { orderStore.fetchOrders() })
</script>
