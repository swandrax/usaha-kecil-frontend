<template>
  <div class="product-detail-page py-5">
    <div class="container">
      <!-- Loading -->
      <div v-if="productStore.loading" class="text-center py-5">
        <div class="spinner-border text-warning" role="status"></div>
      </div>

      <!-- Not Found -->
      <div v-else-if="!product" class="empty-state">
        <div class="empty-state-icon">🔍</div>
        <h5 class="empty-state-title">Produk Tidak Ditemukan</h5>
        <router-link to="/menu" class="btn btn-outline-primary mt-3">Kembali ke Menu</router-link>
      </div>

      <!-- Product Detail -->
      <div v-else class="row g-5">
        <div class="col-lg-5">
          <div class="card border-0 overflow-hidden" style="border-radius:var(--ukk-radius-xl)">
            <div class="product-placeholder d-flex align-items-center justify-content-center" style="height:360px; background:linear-gradient(135deg,#FFF3E0,#FFE0B2)">
              <span style="font-size:6rem">{{ getEmoji(product.category) }}</span>
            </div>
          </div>
        </div>

        <div class="col-lg-7">
          <nav class="mb-3">
            <ol class="breadcrumb small">
              <li class="breadcrumb-item"><router-link to="/">Beranda</router-link></li>
              <li class="breadcrumb-item"><router-link to="/menu">Menu</router-link></li>
              <li class="breadcrumb-item active">{{ product.name }}</li>
            </ol>
          </nav>

          <span class="badge rounded-pill bg-warning text-dark mb-2">{{ product.category }}</span>
          <h1 class="fw-bold mb-2" style="font-size:2rem">{{ product.name }}</h1>
          <p class="text-muted mb-4" style="line-height:1.8">{{ product.description }}</p>

          <div class="price-tag price-tag-lg mb-4">
            {{ formatRupiah(product.price) }}
            <span class="text-muted" style="font-size:0.9rem; font-weight:400"> / {{ product.unit }}</span>
          </div>

          <!-- Status -->
          <div class="d-flex align-items-center gap-3 mb-4">
            <span class="badge" :class="product.available ? 'bg-success' : 'bg-danger'">
              {{ product.available ? '✓ Tersedia' : '✗ Habis' }}
            </span>
            <span v-if="product.stock" class="text-muted small">Stok: {{ product.stock }} {{ product.unit }}</span>
          </div>

          <!-- Quantity -->
          <div class="mb-4">
            <label class="form-label fw-semibold">Jumlah</label>
            <div class="quantity-selector">
              <button class="btn" @click="decreaseQty" :disabled="qty <= 1">
                <i class="bi bi-dash"></i>
              </button>
              <span class="qty-value">{{ qty }}</span>
              <button class="btn" @click="increaseQty">
                <i class="bi bi-plus"></i>
              </button>
            </div>
            <span class="ms-3 text-muted">
              Subtotal: <strong class="text-orange">{{ formatRupiah(product.price * qty) }}</strong>
            </span>
          </div>

          <!-- Actions -->
          <div class="d-flex flex-wrap gap-3">
            <button
              class="btn btn-primary btn-lg px-5"
              :disabled="!product.available"
              @click="handleAddToCart"
            >
              <i class="bi bi-cart-plus me-2"></i>
              Tambah ke Keranjang
            </button>
            <a :href="waLink" target="_blank" class="btn btn-whatsapp btn-lg px-4">
              <i class="bi bi-whatsapp me-2"></i>Tanya via WA
            </a>
          </div>

          <!-- Added notification -->
          <div v-if="showAdded" class="alert alert-success mt-3 fade-in d-flex align-items-center" role="alert">
            <i class="bi bi-check-circle-fill me-2"></i>
            {{ qty }} {{ product.name }} ditambahkan ke keranjang!
            <router-link to="/cart" class="ms-auto btn btn-sm btn-success">Lihat Keranjang</router-link>
          </div>

          <!-- Tags -->
          <div v-if="product.tags?.length" class="mt-4">
            <span v-for="tag in product.tags" :key="tag" class="badge bg-light text-muted me-1 mb-1">
              #{{ tag }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useProductStore } from '../../stores/productStore'
import { useCartStore } from '../../stores/cartStore'
import { formatRupiah } from '../../utils/formatters'
import { generateWhatsAppLink } from '../../utils/whatsapp'

const route = useRoute()
const productStore = useProductStore()
const cartStore = useCartStore()

const qty = ref(1)
const showAdded = ref(false)

const product = computed(() => productStore.product)

const waLink = computed(() => {
  if (!product.value) return '#'
  return generateWhatsAppLink(`Halo, saya ingin bertanya tentang ${product.value.name} (${formatRupiah(product.value.price)}/${product.value.unit})`)
})

function getEmoji(category) {
  const map = { Gorengan: '🍳', Lontong: '🍙', Minuman: '🥤', Paket: '📦' }
  return map[category] || '🍽️'
}

function increaseQty() { qty.value++ }
function decreaseQty() { if (qty.value > 1) qty.value-- }

function handleAddToCart() {
  if (product.value?.available) {
    cartStore.addItem(product.value, qty.value)
    showAdded.value = true
    setTimeout(() => { showAdded.value = false }, 4000)
  }
}

onMounted(() => {
  productStore.fetchProduct(route.params.id)
})

watch(() => route.params.id, (newId) => {
  if (newId) {
    productStore.fetchProduct(newId)
    qty.value = 1
    showAdded.value = false
  }
})
</script>
