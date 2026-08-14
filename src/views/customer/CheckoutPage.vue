<template>
  <div class="checkout-page py-5">
    <div class="container">
      <div class="text-center mb-5">
        <div class="section-divider mx-auto"></div>
        <h1 class="section-title">Checkout</h1>
        <p class="section-subtitle">Lengkapi data pemesanan Anda</p>
      </div>

      <div class="row g-4">
        <!-- Form -->
        <div class="col-lg-7">
          <div class="card">
            <div class="card-body p-4">
              <h5 class="fw-bold mb-4"><i class="bi bi-person me-2"></i>Data Pemesan</h5>

              <div class="mb-3">
                <label class="form-label">Nama Pemesan <span class="text-danger">*</span></label>
                <input v-model="form.customerName" type="text" class="form-control" :class="{'is-invalid': errors.customerName}" placeholder="Masukkan nama pemesan">
                <div class="invalid-feedback">{{ errors.customerName }}</div>
              </div>

              <div class="mb-3">
                <label class="form-label">Nomor WhatsApp <span class="text-danger">*</span></label>
                <input v-model="form.whatsapp" type="tel" class="form-control" :class="{'is-invalid': errors.whatsapp}" placeholder="Contoh: 081234567890">
                <div class="invalid-feedback">{{ errors.whatsapp }}</div>
              </div>

              <div class="mb-3">
                <label class="form-label">Jenis Pesanan <span class="text-danger">*</span></label>
                <div class="d-flex gap-3">
                  <div class="form-check">
                    <input v-model="form.orderType" class="form-check-input" type="radio" value="pickup" id="orderPickup">
                    <label class="form-check-label fw-semibold" for="orderPickup">
                      <i class="bi bi-shop me-1"></i>Pickup (Ambil Sendiri)
                    </label>
                  </div>
                  <div class="form-check">
                    <input v-model="form.orderType" class="form-check-input" type="radio" value="delivery" id="orderDelivery" @change="initMapDelay">
                    <label class="form-check-label fw-semibold" for="orderDelivery">
                      <i class="bi bi-truck me-1"></i>Delivery
                    </label>
                  </div>
                </div>
              </div>

              <div v-if="form.orderType === 'delivery'" class="mb-3">
                <label class="form-label">Alamat Pengiriman & Titik Lokasi <span class="text-danger">*</span></label>
                <!-- Leaflet Map Container -->
                <div id="deliveryMap" style="height: 250px; border-radius: 8px; z-index: 1;" class="mb-2 border bg-light"></div>
                <p class="small text-muted mb-2"><i class="bi bi-info-circle me-1"></i>Geser peta untuk menandai titik lokasi persis pengiriman.</p>
                <textarea v-model="form.address" class="form-control" :class="{'is-invalid': errors.address}" rows="2" placeholder="Detail alamat (Jalan, RT/RW, Patokan)"></textarea>
                <div class="invalid-feedback">{{ errors.address }}</div>
              </div>

              <div class="row g-3 mb-3">
                <div class="col-md-6">
                  <label class="form-label">Tanggal <span class="text-danger">*</span></label>
                  <input v-model="form.date" type="date" class="form-control" :class="{'is-invalid': errors.date}" :min="today">
                  <div class="invalid-feedback">{{ errors.date }}</div>
                </div>
                <div class="col-md-6">
                  <label class="form-label">Waktu</label>
                  <input v-model="form.time" type="time" class="form-control" placeholder="Pilih waktu">
                </div>
              </div>

              <h5 class="fw-bold mb-3 mt-4"><i class="bi bi-credit-card me-2"></i>Metode Pembayaran</h5>

              <div class="row g-3 mb-3">
                <div v-for="method in paymentStore.methods" :key="method.id" class="col-md-6">
                  <div
                    class="card p-3 cursor-pointer"
                    :class="{ 'border-warning': form.paymentMethod === method.id }"
                    style="cursor:pointer"
                    @click="form.paymentMethod = method.id"
                  >
                    <div class="d-flex align-items-center gap-3">
                      <i :class="method.icon" style="font-size:1.5rem" class="text-orange"></i>
                      <div>
                        <div class="fw-bold small">{{ method.name }}</div>
                        <div class="text-muted" style="font-size:0.75rem">{{ method.description }}</div>
                      </div>
                      <i v-if="form.paymentMethod === method.id" class="bi bi-check-circle-fill text-success ms-auto"></i>
                    </div>
                  </div>
                </div>
              </div>
              <div v-if="errors.paymentMethod" class="text-danger small mb-3">{{ errors.paymentMethod }}</div>

              <div class="mb-3">
                <label class="form-label">Catatan Pesanan</label>
                <textarea v-model="form.notes" class="form-control" rows="2" placeholder="Contoh: tidak pedas / pisahkan sambal / dll."></textarea>
              </div>
            </div>
          </div>
        </div>

        <!-- Summary -->
        <div class="col-lg-5">
          <div class="card" style="position:sticky;top:90px">
            <div class="card-body p-4">
              <h5 class="fw-bold mb-4"><i class="bi bi-receipt me-2"></i>Ringkasan Pesanan</h5>

              <div v-for="item in cartStore.items" :key="item.id" class="d-flex justify-content-between align-items-center mb-2">
                <div>
                  <span class="fw-semibold small">{{ item.name }}</span>
                  <span class="text-muted small"> x{{ item.quantity }}</span>
                </div>
                <span class="small fw-semibold">{{ formatRupiah(item.price * item.quantity) }}</span>
              </div>

              <hr>

              <div class="d-flex justify-content-between align-items-center mb-4">
                <span class="fw-bold">Total</span>
                <span class="price-tag price-tag-lg">{{ formatRupiah(cartStore.subtotal) }}</span>
              </div>

              <button
                class="btn btn-primary w-100 btn-lg mb-2"
                :disabled="loading"
                @click="submitOrder"
              >
                <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
                <i v-else class="bi bi-bag-check me-2"></i>
                {{ loading ? 'Memproses...' : 'Buat Pesanan' }}
              </button>

              <button class="btn btn-whatsapp w-100" @click="submitViaWhatsApp">
                <i class="bi bi-whatsapp me-2"></i>Pesan via WhatsApp
              </button>

              <p class="text-muted small mt-3 text-center">
                <i class="bi bi-shield-check me-1"></i>
                Pesanan akan dikonfirmasi oleh tim kami
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../../stores/cartStore'
import { useOrderStore } from '../../stores/orderStore'
import { usePaymentStore } from '../../stores/paymentStore'
import { formatRupiah } from '../../utils/formatters'
import { validateOrderForm, hasErrors } from '../../utils/validators'
import { useWhatsApp } from '../../composables/useWhatsApp'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Fix marker icon issue in Leaflet + Vite
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
})

const router = useRouter()
const cartStore = useCartStore()
const orderStore = useOrderStore()
const paymentStore = usePaymentStore()
const { openOrderWhatsApp } = useWhatsApp()

const loading = ref(false)
const errors = ref({})
const today = new Date().toISOString().split('T')[0]

const form = reactive({
  customerName: '',
  whatsapp: '',
  address: '',
  orderType: 'pickup',
  date: today,
  time: '',
  paymentMethod: '',
  notes: '',
  lat: null,
  lng: null
})

let map = null
let marker = null

function initMapDelay() {
  if (form.orderType === 'delivery') {
    nextTick(() => {
      initMap()
    })
  }
}

function initMap() {
  if (map) return // Already initialized

  // Default coordinate (Example: Jakarta)
  const defaultLat = -6.200000
  const defaultLng = 106.816666

  map = L.map('deliveryMap').setView([defaultLat, defaultLng], 13)

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map)

  marker = L.marker([defaultLat, defaultLng], { draggable: true }).addTo(map)

  // Update form coordinates on marker drag
  marker.on('dragend', function (e) {
    const position = marker.getLatLng()
    form.lat = position.lat
    form.lng = position.lng
  })

  // Try to get user location
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(position => {
      const lat = position.coords.latitude
      const lng = position.coords.longitude
      map.setView([lat, lng], 15)
      marker.setLatLng([lat, lng])
      form.lat = lat
      form.lng = lng
    })
  }
}

async function submitOrder() {
  errors.value = validateOrderForm(form)
  if (hasErrors(errors.value)) return

  loading.value = true
  try {
    const orderData = {
      ...form,
      items: cartStore.items.map(item => ({
        productId: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        subtotal: item.price * item.quantity,
        bundleId: item.bundleId || null
      })),
      total: cartStore.subtotal
    }

    const order = await orderStore.createOrder(orderData)
    cartStore.clearCart()
    
    // Check if QRIS Payment
    if (form.paymentMethod === 'QRIS') {
      router.push({ name: 'payment-qris', params: { id: order.id } })
    } else {
      router.push({ name: 'order-detail', params: { id: order.id } })
    }
  } catch {
    // Error handled by store
  } finally {
    loading.value = false
  }
}

function submitViaWhatsApp() {
  errors.value = validateOrderForm(form)
  if (hasErrors(errors.value)) return

  openOrderWhatsApp({
    ...form,
    items: cartStore.items,
    total: cartStore.subtotal
  })
}

onMounted(() => {
  paymentStore.fetchMethods()
  if (cartStore.isEmpty) {
    router.push('/menu')
  }
})
</script>
