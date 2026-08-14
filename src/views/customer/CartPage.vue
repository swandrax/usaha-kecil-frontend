<template>
  <div class="cart-page py-5">
    <div class="container">
      <div class="text-center mb-5">
        <div class="section-divider mx-auto"></div>
        <h1 class="section-title">Keranjang Belanja</h1>
      </div>

      <!-- Empty Cart -->
      <div v-if="cartStore.isEmpty" class="empty-state">
        <div class="empty-state-icon">🛒</div>
        <h5 class="empty-state-title">Keranjang Masih Kosong</h5>
        <p class="empty-state-text">Yuk pilih jajanan favoritmu!</p>
        <router-link to="/menu" class="btn btn-primary mt-3">
          <i class="bi bi-shop me-2"></i>Lihat Menu
        </router-link>
      </div>

      <!-- Cart Items -->
      <div v-else class="row g-4">
        <div class="col-lg-8">
          <div class="card">
            <div class="card-body p-0">
              <div v-for="(item, i) in cartStore.items" :key="item.id"
                class="d-flex align-items-center p-3 gap-3"
                :class="{ 'border-bottom': i < cartStore.items.length - 1 }"
              >
                <!-- Thumbnail -->
                <div class="flex-shrink-0 rounded-3 d-flex align-items-center justify-content-center"
                  style="width:64px;height:64px;background:linear-gradient(135deg,#FFF3E0,#FFE0B2)">
                  <span style="font-size:1.8rem">{{ item.category === 'bundle' ? '📦' : '🍳' }}</span>
                </div>

                <!-- Info -->
                <div class="flex-grow-1">
                  <h6 class="fw-bold mb-1">{{ item.name }}</h6>
                  <span class="text-muted small">{{ formatRupiah(item.price) }} / {{ item.unit }}</span>
                  <!-- Bundle items preview -->
                  <div v-if="item.bundleItems" class="mt-1">
                    <small class="text-muted">Isi: {{ item.bundleItems.map(bi => bi.name).join(', ') }}</small>
                  </div>
                </div>

                <!-- Quantity -->
                <div class="quantity-selector">
                  <button class="btn" @click="cartStore.updateQuantity(item.id, item.quantity - 1)">
                    <i class="bi bi-dash"></i>
                  </button>
                  <span class="qty-value">{{ item.quantity }}</span>
                  <button class="btn" @click="cartStore.updateQuantity(item.id, item.quantity + 1)">
                    <i class="bi bi-plus"></i>
                  </button>
                </div>

                <!-- Subtotal -->
                <div class="text-end" style="min-width:100px">
                  <span class="fw-bold text-orange">{{ formatRupiah(item.price * item.quantity) }}</span>
                </div>

                <!-- Remove -->
                <button class="btn btn-link text-danger p-0" @click="cartStore.removeItem(item.id)">
                  <i class="bi bi-trash3"></i>
                </button>
              </div>
            </div>
          </div>

          <div class="mt-3 d-flex justify-content-between">
            <router-link to="/menu" class="btn btn-outline-primary btn-sm">
              <i class="bi bi-arrow-left me-1"></i>Tambah Lagi
            </router-link>
            <button class="btn btn-outline-danger btn-sm" @click="cartStore.clearCart()">
              <i class="bi bi-trash me-1"></i>Kosongkan
            </button>
          </div>
        </div>

        <!-- Summary -->
        <div class="col-lg-4">
          <div class="card" style="position:sticky;top:90px">
            <div class="card-body">
              <h5 class="fw-bold mb-4">Ringkasan Pesanan</h5>
              <div class="d-flex justify-content-between mb-2">
                <span class="text-muted">Jumlah Item</span>
                <span class="fw-semibold">{{ cartStore.totalItems }} item</span>
              </div>
              <div class="d-flex justify-content-between mb-3">
                <span class="text-muted">Subtotal</span>
                <span class="fw-bold text-orange" style="font-size:1.2rem">{{ formatRupiah(cartStore.subtotal) }}</span>
              </div>
              <p class="text-muted small mb-4">
                <i class="bi bi-info-circle me-1"></i>
                Harga final akan dikonfirmasi saat checkout.
              </p>
              <router-link to="/checkout" class="btn btn-primary w-100 btn-lg mb-2">
                <i class="bi bi-bag-check me-2"></i>Lanjut ke Checkout
              </router-link>
              <a :href="waDirectLink" target="_blank" class="btn btn-whatsapp w-100">
                <i class="bi bi-whatsapp me-2"></i>Pesan via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useCartStore } from '../../stores/cartStore'
import { formatRupiah } from '../../utils/formatters'
import { generateWhatsAppOrderLink } from '../../utils/whatsapp'

const cartStore = useCartStore()

const waDirectLink = computed(() => {
  return generateWhatsAppOrderLink({
    customerName: '',
    whatsapp: '',
    items: cartStore.items,
    total: cartStore.subtotal,
    paymentMethod: '',
    orderType: '',
    date: '',
    time: '',
    address: '',
    notes: ''
  })
})
</script>
