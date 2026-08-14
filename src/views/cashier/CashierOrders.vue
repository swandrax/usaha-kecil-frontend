<template>
  <div>
    <h4 class="fw-bold mb-4 d-print-none">Pesanan Masuk</h4>
    
    <!-- Tampilan Struk Kasir (Hanya Muncul Saat Print) -->
    <div class="d-none d-print-block receipt-print-area">
      <div v-if="selectedOrder" class="receipt-content">
        <div class="text-center mb-3">
          <h4 class="fw-bold mb-1">Usaha Kecil Kecilan</h4>
          <p class="small text-muted mb-0">Jl. Jajanan No. 123</p>
          <p class="small text-muted mb-2">Telp: 08123456789</p>
          <div class="border-top border-bottom border-dark border-dashed py-1 my-2">
            <h5 class="fw-bold mb-0">Struk Pesanan</h5>
          </div>
        </div>
        <div class="mb-3">
          <div class="d-flex justify-content-between small">
            <span>Order ID:</span>
            <span>{{ selectedOrder.id }}</span>
          </div>
          <div class="d-flex justify-content-between small">
            <span>Tanggal:</span>
            <span>{{ selectedOrder.date }}</span>
          </div>
          <div class="d-flex justify-content-between small">
            <span>Pelanggan:</span>
            <span>{{ selectedOrder.customer }}</span>
          </div>
          <div class="d-flex justify-content-between small">
            <span>Tipe:</span>
            <span>{{ selectedOrder.type === 'dine-in' ? 'Makan di Tempat' : 'Bungkus' }}</span>
          </div>
        </div>
        <div class="border-top border-dark border-dashed mb-2 pt-2">
          <div v-for="(item, index) in selectedOrder.items" :key="index" class="mb-2">
            <div class="d-flex justify-content-between small fw-bold">
              <span>{{ item.name }}</span>
            </div>
            <div class="d-flex justify-content-between small">
              <span>{{ item.qty }}x @ {{ formatRupiah(item.price) }}</span>
              <span>{{ formatRupiah(item.qty * item.price) }}</span>
            </div>
          </div>
        </div>
        <div class="border-top border-dark border-dashed pt-2 mt-2">
          <div class="d-flex justify-content-between fw-bold">
            <span>Total:</span>
            <span>{{ formatRupiah(selectedOrder.total) }}</span>
          </div>
        </div>
        <div class="text-center mt-4">
          <p class="small fst-italic">Terima kasih atas pesanannya!</p>
        </div>
      </div>
    </div>

    <!-- Tampilan Utama (Disembunyikan Saat Print) -->
    <div class="card p-4 d-print-none">
      <div class="d-flex flex-wrap gap-2 mb-4">
        <button v-for="s in statuses" :key="s.value" class="btn btn-sm" :class="activeStatus === s.value ? 'btn-primary' : 'btn-outline-secondary'" @click="activeStatus = s.value">
          {{ s.label }}
        </button>
      </div>
      <div class="input-group mb-4" style="max-width:400px">
        <span class="input-group-text bg-white"><i class="bi bi-search"></i></span>
        <input type="text" class="form-control" placeholder="Cari pesanan atau customer...">
      </div>
      
      <div class="table-responsive">
        <table class="table table-hover align-middle">
          <thead class="table-light">
            <tr>
              <th>ID</th>
              <th>Customer</th>
              <th>Total</th>
              <th>Tipe</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="order in mockOrders" :key="order.id">
              <td><strong>{{ order.id }}</strong></td>
              <td>{{ order.customer }}</td>
              <td>{{ formatRupiah(order.total) }}</td>
              <td>
                <span class="badge bg-light text-dark border">
                  <i class="bi" :class="order.type === 'dine-in' ? 'bi-shop' : 'bi-bag-check'"></i>
                  {{ order.type === 'dine-in' ? 'Makan Sini' : 'Bungkus' }}
                </span>
              </td>
              <td><span class="badge badge-status" :class="getStatusBadgeClass(order.status)">{{ order.status }}</span></td>
              <td>
                <button class="btn btn-sm btn-outline-primary" @click="openReceipt(order)">
                  <i class="bi bi-receipt me-1"></i>Detail / Print
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal Detail/Print Struk -->
    <div class="modal fade d-print-none" id="receiptModal" tabindex="-1">
      <div class="modal-dialog modal-dialog-centered modal-sm">
        <div class="modal-content">
          <div class="modal-header border-0 pb-0">
            <h5 class="modal-title fw-bold">Detail Pesanan</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body bg-light rounded m-3 p-3" v-if="selectedOrder">
            <!-- Preview of receipt in modal -->
            <div class="text-center mb-3">
              <h5 class="fw-bold mb-0">Usaha Kecil Kecilan</h5>
            </div>
            <div class="d-flex justify-content-between small mb-2">
              <span class="text-muted">Order ID:</span>
              <span class="fw-bold">{{ selectedOrder.id }}</span>
            </div>
            <hr class="border-dashed">
            <div v-for="(item, idx) in selectedOrder.items" :key="idx" class="d-flex justify-content-between small mb-1">
              <span>{{ item.qty }}x {{ item.name }}</span>
              <span>{{ formatRupiah(item.qty * item.price) }}</span>
            </div>
            <hr class="border-dashed">
            <div class="d-flex justify-content-between fw-bold">
              <span>Total</span>
              <span>{{ formatRupiah(selectedOrder.total) }}</span>
            </div>
          </div>
          <div class="modal-footer border-0 pt-0 justify-content-between">
            <button type="button" class="btn btn-light" data-bs-dismiss="modal">Tutup</button>
            <button type="button" class="btn btn-primary" @click="printReceipt">
              <i class="bi bi-printer me-2"></i>Print Thermal
            </button>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { formatRupiah } from '../../utils/formatters'

const activeStatus = ref('')
const statuses = [
  { value: '', label: 'Semua' },
  { value: 'PENDING', label: 'Pending' },
  { value: 'CONFIRMED', label: 'Dikonfirmasi' },
  { value: 'COMPLETED', label: 'Selesai' }
]

const mockOrders = ref([
  {
    id: 'ORD-001',
    customer: 'Budi Santoso',
    date: '14 Agustus 2026 18:30',
    type: 'takeaway',
    status: 'COMPLETED',
    total: 25000,
    items: [
      { name: 'Paket Lontong Gorengan', qty: 2, price: 10000 },
      { name: 'Es Teh Manis', qty: 1, price: 5000 }
    ]
  },
  {
    id: 'ORD-002',
    customer: 'Siti Aminah',
    date: '14 Agustus 2026 19:15',
    type: 'dine-in',
    status: 'PENDING',
    total: 35000,
    items: [
      { name: 'Paket Bukber Berdua', qty: 1, price: 35000 }
    ]
  }
])

const selectedOrder = ref(null)
let modalInstance = null

onMounted(() => {
  // eslint-disable-next-line no-undef
  modalInstance = new bootstrap.Modal(document.getElementById('receiptModal'))
})

function openReceipt(order) {
  selectedOrder.value = order
  modalInstance.show()
}

function printReceipt() {
  modalInstance.hide()
  setTimeout(() => {
    window.print()
  }, 500)
}

function getStatusBadgeClass(status) {
  if (status === 'PENDING') return 'badge-pending'
  if (status === 'CONFIRMED') return 'badge-confirmed'
  if (status === 'COMPLETED') return 'badge-completed'
  return 'badge-secondary'
}
</script>

<style scoped>
.border-dashed {
  border-style: dashed !important;
}

/* Print Styles optimized for Thermal Printer (58mm/80mm width) */
@media print {
  @page {
    margin: 0;
    size: 80mm 200mm; /* Thermal paper width */
  }
  
  body * {
    visibility: hidden;
  }
  
  .receipt-print-area, .receipt-print-area * {
    visibility: visible;
  }
  
  .receipt-print-area {
    position: absolute;
    left: 0;
    top: 0;
    width: 80mm; /* Thermal printer width */
    padding: 5mm;
    margin: 0 auto;
    font-family: monospace, sans-serif;
    color: #000;
  }
  
  .receipt-content {
    font-size: 12px;
    line-height: 1.4;
  }
}
</style>
