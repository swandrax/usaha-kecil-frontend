<template>
  <div class="payment-qris-page py-5">
    <div class="container d-flex justify-content-center">
      <div class="card p-4 text-center shadow-sm" style="max-width: 400px; width: 100%;">
        <div class="mb-4">
          <img src="https://upload.wikimedia.org/wikipedia/commons/a/a2/Logo_QRIS.svg" alt="QRIS Logo" height="40" class="mb-3">
          <h5 class="fw-bold">Pembayaran QRIS</h5>
          <p class="text-muted small">Scan QR Code ini menggunakan aplikasi M-Banking atau E-Wallet Anda (Mockup).</p>
        </div>
        
        <div class="border rounded p-3 mb-4 bg-light position-relative">
          <img src="https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=MOCK_QRIS_PAYMENT" alt="QR Code" class="img-fluid rounded shadow-sm">
          <div v-if="success" class="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center bg-white" style="opacity: 0.9;">
            <i class="bi bi-check-circle-fill text-success" style="font-size: 5rem;"></i>
          </div>
        </div>

        <div class="mb-4">
          <h4 class="fw-bold text-orange mb-1">{{ formatRupiah(order?.total || 0) }}</h4>
          <p class="small fw-semibold text-muted mb-0">Order ID: {{ order?.id }}</p>
        </div>

        <div v-if="!success" class="mb-4">
          <div class="d-flex align-items-center justify-content-center text-danger fw-bold gap-2">
            <i class="bi bi-stopwatch"></i>
            <span>{{ minutes }}:{{ seconds < 10 ? '0' + seconds : seconds }}</span>
          </div>
          <p class="small text-muted mt-1">Menunggu pembayaran...</p>
        </div>
        <div v-else class="mb-4">
          <h5 class="text-success fw-bold">Pembayaran Berhasil!</h5>
        </div>

        <!-- Tombol Simulasi (Mockup Only) -->
        <button 
          class="btn w-100 mb-2" 
          :class="success ? 'btn-success' : 'btn-outline-primary'" 
          @click="simulatePaymentSuccess"
          :disabled="success"
        >
          <span v-if="simulating" class="spinner-border spinner-border-sm me-2"></span>
          <i v-else-if="!success" class="bi bi-magic me-2"></i>
          {{ success ? 'Pembayaran Diterima' : (simulating ? 'Mensimulasikan...' : 'Simulasi Bayar Sukses') }}
        </button>

        <router-link v-if="!success" :to="{ name: 'order-detail', params: { id: order?.id } }" class="btn btn-link text-muted small w-100">
          Bayar Nanti (Kembali ke Pesanan)
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useOrderStore } from '../../stores/orderStore'
import { formatRupiah } from '../../utils/formatters'
import confetti from 'canvas-confetti'

const route = useRoute()
const router = useRouter()
const orderStore = useOrderStore()

const order = ref(null)
const timeLeft = ref(15 * 60) // 15 minutes
const timer = ref(null)

const minutes = ref(15)
const seconds = ref(0)

const simulating = ref(false)
const success = ref(false)

onMounted(() => {
  const o = orderStore.orders.find(o => o.id === route.params.id)
  if (!o) {
    router.push('/')
    return
  }
  order.value = o

  // Start countdown timer
  timer.value = setInterval(() => {
    if (timeLeft.value > 0) {
      timeLeft.value--
      minutes.value = Math.floor(timeLeft.value / 60)
      seconds.value = timeLeft.value % 60
    } else {
      clearInterval(timer.value)
    }
  }, 1000)
})

onUnmounted(() => {
  if (timer.value) clearInterval(timer.value)
})

function simulatePaymentSuccess() {
  simulating.value = true
  
  // Simulate network request delay
  setTimeout(() => {
    simulating.value = false
    success.value = true
    clearInterval(timer.value)
    
    // Update order status in store
    orderStore.updateOrderStatus(order.value.id, 'CONFIRMED')
    
    // Trigger confetti!
    var duration = 3 * 1000;
    var end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#E8751A', '#43A047']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#E8751A', '#43A047']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());

    // Redirect after a few seconds
    setTimeout(() => {
      router.push({ name: 'order-detail', params: { id: order.value.id } })
    }, 3500)
    
  }, 1500)
}
</script>
