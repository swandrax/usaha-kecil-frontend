<template>
  <div class="menu-page py-5">
    <div class="container">
      <!-- Header -->
      <div class="text-center mb-5">
        <div class="section-divider mx-auto"></div>
        <h1 class="section-title">Menu Kami</h1>
        <p class="section-subtitle">Pilih jajanan favoritmu dan pesan sekarang</p>
      </div>

      <!-- Filters -->
      <div class="row g-3 mb-4">
        <div class="col-md-5">
          <div class="input-group">
            <span class="input-group-text bg-white"><i class="bi bi-search"></i></span>
            <input
              v-model="search"
              type="text"
              class="form-control"
              placeholder="Cari produk..."
              @input="handleSearch"
            >
          </div>
        </div>
        <div class="col-md-4">
          <select v-model="selectedCategory" class="form-select" @change="handleCategoryChange">
            <option value="">Semua Kategori</option>
            <option v-for="cat in productStore.categories" :key="cat.id" :value="cat.name">
              {{ cat.icon }} {{ cat.name }} ({{ cat.count }})
            </option>
          </select>
        </div>
        <div class="col-md-3">
          <select v-model="sortBy" class="form-select" @change="handleSort">
            <option value="name">Nama (A-Z)</option>
            <option value="price_asc">Harga Terendah</option>
            <option value="price_desc">Harga Tertinggi</option>
            <option value="popular">Terpopuler</option>
          </select>
        </div>
      </div>

      <!-- Loading -->
      <div v-if="productStore.loading" class="text-center py-5">
        <div class="spinner-border text-warning" role="status">
          <span class="visually-hidden">Memuat...</span>
        </div>
        <p class="text-muted mt-3">Memuat produk...</p>
      </div>

      <!-- Empty State -->
      <div v-else-if="sortedProducts.length === 0" class="empty-state">
        <div class="empty-state-icon">🔍</div>
        <h5 class="empty-state-title">Produk Tidak Ditemukan</h5>
        <p class="empty-state-text">Coba ubah kata kunci atau filter kategori</p>
        <button class="btn btn-outline-primary mt-3" @click="resetFilters">Reset Filter</button>
      </div>

      <!-- Products Grid -->
      <div v-else class="row g-4">
        <div v-for="product in sortedProducts" :key="product.id" class="col-sm-6 col-lg-4 col-xl-3">
          <div class="card card-product h-100" @click="goToProduct(product.id)">
            <div class="card-img-wrapper">
              <div class="product-placeholder d-flex align-items-center justify-content-center" style="height:180px; background:linear-gradient(135deg,#FFF3E0,#FFE0B2)">
                <span style="font-size:3rem">{{ getEmoji(product.category) }}</span>
              </div>
              <span v-if="!product.available" class="position-absolute top-0 end-0 m-2 badge bg-danger">Habis</span>
            </div>
            <div class="card-body pb-2">
              <h6 class="fw-bold mb-1">{{ product.name }}</h6>
              <p class="text-muted small mb-2" style="line-height:1.4">{{ truncateText(product.description, 60) }}</p>
              <div class="d-flex justify-content-between align-items-center">
                <span class="price-tag price-tag-sm">{{ formatRupiah(product.price) }}</span>
                <span class="text-muted" style="font-size:0.75rem">/ {{ product.unit }}</span>
              </div>
            </div>
            <div class="card-footer bg-transparent border-0 pt-0 pb-3 px-3">
              <button
                class="btn btn-primary btn-sm w-100"
                :disabled="!product.available"
                @click.stop="addToCart(product)"
              >
                <i class="bi bi-cart-plus me-1"></i>
                {{ product.available ? 'Tambah' : 'Habis' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useProductStore } from '../../stores/productStore'
import { useCartStore } from '../../stores/cartStore'
import { formatRupiah, truncateText } from '../../utils/formatters'

const router = useRouter()
const productStore = useProductStore()
const cartStore = useCartStore()

const search = ref('')
const selectedCategory = ref('')
const sortBy = ref('name')

const sortedProducts = computed(() => {
  let list = [...productStore.products]

  if (search.value) {
    const q = search.value.toLowerCase()
    list = list.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q))
  }
  if (selectedCategory.value) {
    list = list.filter(p => p.category === selectedCategory.value)
  }

  switch (sortBy.value) {
    case 'price_asc': list.sort((a, b) => a.price - b.price); break
    case 'price_desc': list.sort((a, b) => b.price - a.price); break
    case 'popular': list.sort((a, b) => (b.sold || 0) - (a.sold || 0)); break
    default: list.sort((a, b) => a.name.localeCompare(b.name))
  }
  return list
})

function getEmoji(category) {
  const map = { Gorengan: '🍳', Lontong: '🍙', Minuman: '🥤', Paket: '📦' }
  return map[category] || '🍽️'
}

function goToProduct(id) {
  router.push(`/menu/${id}`)
}

function addToCart(product) {
  if (product.available) cartStore.addItem(product, 1)
}

function handleSearch() {
  // Client-side filtering is handled by computed
}

function handleCategoryChange() {}
function handleSort() {}

function resetFilters() {
  search.value = ''
  selectedCategory.value = ''
  sortBy.value = 'name'
}

onMounted(() => {
  productStore.fetchProducts()
  productStore.fetchCategories()
})
</script>
