<template>
  <div class="order-detail-page py-5">
    <div class="container">
      <div v-if="orderStore.loading" class="text-center py-5">
        <div class="spinner-border text-warning"></div>
      </div>
      <div v-else-if="!order" class="empty-state">
        <div class="empty-state-icon">🔍</div>
        <h5 class="empty-state-title">Pesanan Tidak Ditemukan</h5>
        <router-link to="/order" class="btn btn-outline-primary mt-3">Kembali</router-link>
      </div>
      <div v-else>
        <div class="row justify-content-center">
          <div class="col-lg-8">
            <div class="card">
              <div class="card-body p-4 text-center">
                <div class="mb-3" style="font-size:4rem">✅</div>
                <h3 class="fw-bold mb-2">Pesanan Dibuat!</h3>
                <p class="text-muted mb-3">Pesanan Anda telah dikirim. Silakan konfirmasi via WhatsApp.</p>
                <span class="badge badge-status" :class="getStatusBadgeClass(order.status)">
                  {{ formatOrderStatus(order.status) }}
                </span>
              </div>
              <div class="card-body border-top p-4">
                <h6 class="fw-bold mb-3">Detail Pesanan</h6>
                <div class="row g-2 mb-3">
                  <div class="col-6"><span class="text-muted small">ID Pesanan</span><br><strong>#{{ order.id }}</strong></div>
                  <div class="col-6"><span class="text-muted small">Tanggal</span><br><strong>{{ order.date || '-' }}</strong></div>
                  <div class="col-6"><span class="text-muted small">Nama</span><br><strong>{{ order.customerName || '-' }}</strong></div>
                  <div class="col-6"><span class="text-muted small">WhatsApp</span><br><strong>{{ order.whatsapp || '-' }}</strong></div>
                  <div class="col-6"><span class="text-muted small">Jenis</span><br><strong>{{ order.orderType === 'delivery' ? 'Delivery' : 'Pickup' }}</strong></div>
                  <div class="col-6"><span class="text-muted small">Pembayaran</span><br><strong>{{ order.paymentMethod || '-' }}</strong></div>
                </div>

                <h6 class="fw-bold mb-3 mt-4">Item Pesanan</h6>
                <div v-for="item in order.items" :key="item.productId" class="d-flex justify-content-between mb-2">
                  <span>{{ item.name }} x{{ item.quantity }}</span>
                  <span class="fw-semibold">{{ formatRupiah(item.subtotal || item.price * item.quantity) }}</span>
                </div>
                <hr>
                <div class="d-flex justify-content-between">
                  <strong>Total</strong>
                  <strong class="text-orange" style="font-size:1.2rem">{{ formatRupiah(order.total) }}</strong>
                </div>
              </div>
              <div class="card-body border-top p-4 text-center">
                <a :href="waLink" target="_blank" class="btn btn-whatsapp btn-lg px-5 mb-2">
                  <i class="bi bi-whatsapp me-2"></i>Konfirmasi via WhatsApp
                </a>
                <br>
                <router-link to="/menu" class="btn btn-outline-primary mt-2">Pesan Lagi</router-link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useOrderStore } from '../../stores/orderStore'
import { formatRupiah, formatOrderStatus, getStatusBadgeClass } from '../../utils/formatters'
import { generateWhatsAppOrderLink } from '../../utils/whatsapp'

const route = useRoute()
const orderStore = useOrderStore()

const order = computed(() => orderStore.currentOrder)

const waLink = computed(() => {
  if (!order.value) return '#'
  return generateWhatsAppOrderLink(order.value)
})

onMounted(() => {
  orderStore.fetchOrder(route.params.id)
})
</script>
