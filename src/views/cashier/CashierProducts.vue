<template>
  <div>
    <h4 class="fw-bold mb-4">Produk & Stok</h4>
    <div class="card p-4">
      <div class="input-group mb-4" style="max-width:400px">
        <span class="input-group-text bg-white"><i class="bi bi-search"></i></span>
        <input v-model="search" type="text" class="form-control" placeholder="Cari produk...">
      </div>
      <div class="row g-3">
        <div v-for="p in filteredProducts" :key="p.id" class="col-md-4 col-6">
          <div class="card p-3 text-center" :class="{'border-danger': !p.available}">
            <span style="font-size:2rem">{{ getEmoji(p.category) }}</span>
            <h6 class="fw-bold mt-2 mb-1">{{ p.name }}</h6>
            <p class="text-muted small mb-1">{{ formatRupiah(p.price) }}/{{ p.unit }}</p>
            <div class="mb-2">
              <span class="badge" :class="p.available ? 'bg-success' : 'bg-danger'">
                {{ p.available ? `Stok: ${p.stock}` : 'Habis' }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useProductStore } from '../../stores/productStore'
import { formatRupiah } from '../../utils/formatters'

const productStore = useProductStore()
const search = ref('')

const filteredProducts = computed(() => {
  if (!search.value) return productStore.products
  const q = search.value.toLowerCase()
  return productStore.products.filter(p => p.name.toLowerCase().includes(q))
})

function getEmoji(cat) {
  const m = { Gorengan: '🍳', Lontong: '🍙', Minuman: '🥤', Paket: '📦' }
  return m[cat] || '🍽️'
}

onMounted(() => { productStore.fetchProducts() })
</script>
