<template>
  <div class="ramadan-page">
    <!-- Hero -->
    <section class="ramadan-section text-center" style="padding:5rem 0">
      <div class="container">
        <span style="font-size:4rem">🌙</span>
        <h1 class="fw-bold mt-3 mb-2" style="font-size:2.5rem">Paket Ramadan</h1>
        <p style="opacity:0.85;max-width:500px;margin:0 auto">
          Paket berbuka & takjil spesial untuk keluarga tercinta. Pesan sekarang!
        </p>
      </div>
    </section>

    <!-- Packages -->
    <section class="py-5">
      <div class="container">
        <div v-if="bundleStore.loading" class="text-center py-5">
          <div class="spinner-border text-warning"></div>
        </div>

        <div v-else class="row g-4">
          <div v-for="bundle in bundleStore.bundles" :key="bundle.id" class="col-md-6 col-lg-4">
            <div class="card h-100 hover-lift">
              <div class="card-body p-4">
                <div class="text-center mb-3">
                  <span style="font-size:3rem">{{ bundle.isCustom ? '✨' : '🌙' }}</span>
                </div>
                <h5 class="fw-bold text-center mb-2">{{ bundle.name }}</h5>
                <p class="text-muted text-center small mb-3">{{ bundle.description }}</p>

                <div v-if="bundle.forPersons" class="text-center mb-3">
                  <span class="badge bg-light text-muted"><i class="bi bi-people me-1"></i>{{ bundle.forPersons }}</span>
                </div>

                <!-- Bundle items -->
                <div v-if="bundle.items?.length > 0" class="mb-3">
                  <h6 class="fw-bold small mb-2">Isi Paket:</h6>
                  <ul class="list-unstyled small">
                    <li v-for="item in bundle.items" :key="item.productId" class="mb-1 d-flex justify-content-between">
                      <span>{{ item.quantity }}x {{ item.name }}</span>
                      <span class="text-muted">{{ formatRupiah(item.price * item.quantity) }}</span>
                    </li>
                  </ul>
                </div>

                <div v-if="bundle.price > 0" class="text-center mb-3">
                  <span class="price-tag price-tag-lg">{{ formatRupiah(bundle.price) }}</span>
                </div>

                <button
                  class="btn btn-primary w-100"
                  :disabled="!bundle.available"
                  @click="addBundleToCart(bundle)"
                >
                  <i class="bi bi-cart-plus me-2"></i>
                  {{ bundle.isCustom ? 'Buat Paket Custom' : 'Tambah ke Keranjang' }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useBundleStore } from '../../stores/bundleStore'
import { useCartStore } from '../../stores/cartStore'
import { formatRupiah } from '../../utils/formatters'

const bundleStore = useBundleStore()
const cartStore = useCartStore()
const router = useRouter()

function addBundleToCart(bundle) {
  if (bundle.isCustom) {
    router.push('/menu')
    return
  }
  cartStore.addBundle(bundle)
}

onMounted(() => {
  bundleStore.fetchBundles()
})
</script>
