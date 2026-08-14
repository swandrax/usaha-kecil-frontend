<template>
  <div class="home-page">
    <!-- HERO SECTION -->
    <section class="hero-section" id="hero">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-lg-6 mb-4 mb-lg-0">
            <div class="fade-in-up">
              <span class="badge bg-warning text-dark px-3 py-2 mb-3 rounded-pill fw-semibold">
                <i class="bi bi-fire me-1"></i> {{ $t('home.openDaily') }}
              </span>
              <h1 class="hero-title mb-3" v-html="$t('home.heroTitle')"></h1>
              <p class="hero-subtitle mb-4">
                {{ $t('home.heroSubtitle') }}
              </p>
              <div class="d-flex flex-wrap gap-3">
                <router-link to="/menu" class="btn btn-primary btn-lg px-4">
                  <i class="bi bi-cart3 me-2"></i>{{ $t('home.orderNow') }}
                </router-link>
                <router-link to="/menu" class="btn btn-outline-primary btn-lg px-4">
                  {{ $t('home.viewMenu') }}
                </router-link>
              </div>
            </div>
          </div>
          <div class="col-lg-6 text-center">
            <div class="hero-visual fade-in-up" style="animation-delay:0.2s">
              <div class="hero-emoji-grid">
                <span class="hero-emoji" style="--delay:0s">🍳</span>
                <span class="hero-emoji" style="--delay:0.1s">🥘</span>
                <span class="hero-emoji" style="--delay:0.2s">🍌</span>
                <span class="hero-emoji" style="--delay:0.3s">🧆</span>
                <span class="hero-emoji" style="--delay:0.4s">🥤</span>
                <span class="hero-emoji" style="--delay:0.5s">🌙</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- PRODUCT PREVIEW -->
    <section class="py-5" id="products-preview">
      <div class="container">
        <div class="text-center mb-5">
          <div class="section-divider mx-auto"></div>
          <h2 class="section-title">{{ $t('home.popularMenu') }}</h2>
          <p class="section-subtitle">{{ $t('home.popularDesc') }}</p>
        </div>

        <div v-if="productStore.loading" class="text-center py-5">
          <div class="spinner-border text-warning" role="status">
            <span class="visually-hidden">Memuat...</span>
          </div>
        </div>

        <div v-else class="row g-4">
          <div v-for="product in productStore.popularProducts" :key="product.id" class="col-md-6 col-lg-4">
            <div class="card card-product h-100" @click="goToProduct(product.id)">
              <div class="card-img-wrapper">
                <div class="product-placeholder d-flex align-items-center justify-content-center" style="height:200px; background:linear-gradient(135deg,#FFF3E0,#FFE0B2)">
                  <span style="font-size:3.5rem">{{ getEmoji(product.category) }}</span>
                </div>
              </div>
              <div class="card-body">
                <div class="d-flex justify-content-between align-items-start mb-2">
                  <h5 class="card-title fw-bold mb-0">{{ product.name }}</h5>
                  <span class="badge rounded-pill bg-warning text-dark small">{{ product.category }}</span>
                </div>
                <p class="card-text text-muted small mb-3">{{ product.description }}</p>
                <div class="d-flex justify-content-between align-items-center">
                  <span class="price-tag">{{ formatRupiah(product.price) }}</span>
                  <span class="text-muted small">/ {{ product.unit }}</span>
                </div>
              </div>
              <div class="card-footer bg-transparent border-0 pb-3 px-3">
                <button class="btn btn-primary w-100" @click.stop="addToCart(product)">
                  <i class="bi bi-cart-plus me-2"></i>Tambah ke Keranjang
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="text-center mt-5">
          <router-link to="/menu" class="btn btn-outline-primary btn-lg px-5">
            {{ $t('home.viewAll') }} <i class="bi bi-arrow-right ms-2"></i>
          </router-link>
        </div>
      </div>
    </section>

    <!-- RAMADAN SECTION -->
    <section class="ramadan-section" id="ramadan-preview">
      <div class="container">
        <div class="text-center mb-5">
          <span class="badge bg-warning text-dark px-3 py-2 mb-3 rounded-pill fw-semibold">
            <i class="bi bi-moon-stars-fill me-1"></i> {{ $t('home.ramadanSpecial') }}
          </span>
          <h2 class="fw-bold mb-2" style="font-size:2rem">{{ $t('home.ramadanPackage') }}</h2>
          <p class="mb-0" style="opacity:0.8">{{ $t('home.ramadanDesc') }}</p>
        </div>

        <div class="row g-4">
          <div v-for="bundle in ramadanBundles" :key="bundle.id" class="col-md-6 col-lg-3">
            <div class="ramadan-card text-center h-100">
              <div class="mb-3" style="font-size:3rem">🌙</div>
              <h5 class="fw-bold mb-2">{{ bundle.name }}</h5>
              <p class="small mb-3" style="opacity:0.8">{{ bundle.description }}</p>
              <div v-if="bundle.price > 0" class="mb-2">
                <span class="fw-bold" style="font-size:1.3rem">{{ formatRupiah(bundle.price) }}</span>
              </div>
              <p class="small mb-3" style="opacity:0.7">{{ bundle.forPersons }}</p>
              <router-link to="/ramadan" class="btn btn-warning btn-sm px-4 fw-semibold">
                Lihat Paket
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CARA PESAN -->
    <section class="py-5 bg-white" id="how-to-order">
      <div class="container">
        <div class="text-center mb-5">
          <div class="section-divider mx-auto"></div>
          <h2 class="section-title">{{ $t('home.howToOrder') }}</h2>
          <p class="section-subtitle">{{ $t('home.howToOrderDesc') }}</p>
        </div>

        <div class="row g-4 justify-content-center">
          <div v-for="(step, i) in orderSteps" :key="i" class="col-md-3 col-6">
            <div class="text-center">
              <div class="step-icon mx-auto mb-3">
                <span>{{ step.icon }}</span>
              </div>
              <h6 class="fw-bold">{{ step.title }}</h6>
              <p class="text-muted small">{{ step.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="py-5" id="faq-preview">
      <div class="container">
        <div class="text-center mb-5">
          <div class="section-divider mx-auto"></div>
          <h2 class="section-title">{{ $t('home.faq') }}</h2>
          <p class="section-subtitle">{{ $t('home.faqDesc') }}</p>
        </div>

        <div class="row justify-content-center">
          <div class="col-lg-8">
            <div class="accordion" id="faqAccordion">
              <div v-for="(faq, i) in faqs" :key="faq.id" class="accordion-item border-0 mb-2 rounded-3 overflow-hidden">
                <h2 class="accordion-header">
                  <button
                    class="accordion-button fw-semibold"
                    :class="{ collapsed: i !== 0 }"
                    type="button"
                    data-bs-toggle="collapse"
                    :data-bs-target="'#faq-' + faq.id"
                  >
                    {{ faq.question }}
                  </button>
                </h2>
                <div :id="'faq-' + faq.id" class="accordion-collapse collapse" :class="{ show: i === 0 }" data-bs-parent="#faqAccordion">
                  <div class="accordion-body text-muted">
                    {{ faq.answer }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CONTACT / CTA -->
    <section class="py-5 bg-white" id="contact">
      <div class="container text-center">
        <div class="section-divider mx-auto"></div>
        <h2 class="section-title mb-3">{{ $t('home.contact') }}</h2>
        <p class="section-subtitle mb-4">{{ $t('home.contactDesc') }}</p>
        <div class="d-flex flex-wrap justify-content-center gap-3">
          <a :href="waLinkPrimary" target="_blank" class="btn btn-whatsapp btn-lg px-5">
            <i class="bi bi-whatsapp me-2"></i>WhatsApp 1
          </a>
          <a :href="waLinkSecondary" target="_blank" class="btn btn-whatsapp btn-lg px-5">
            <i class="bi bi-whatsapp me-2"></i>WhatsApp 2
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useProductStore } from '../../stores/productStore'
import { useCartStore } from '../../stores/cartStore'
import { formatRupiah } from '../../utils/formatters'
import { generateWhatsAppLink } from '../../utils/whatsapp'
import { mockBundles, mockFAQ } from '../../services/mockData'

const router = useRouter()
const productStore = useProductStore()
const cartStore = useCartStore()

const ramadanBundles = computed(() => mockBundles.filter(b => b.category === 'ramadan' || b.isCustom))
const faqs = computed(() => mockFAQ.slice(0, 5))
const waLinkPrimary = computed(() => generateWhatsAppLink('Halo, saya ingin memesan.', 'primary'))
const waLinkSecondary = computed(() => generateWhatsAppLink('Halo, saya ingin memesan.', 'secondary'))

const orderSteps = [
  { icon: '📋', title: 'Pilih Menu', desc: 'Jelajahi menu dan pilih yang kamu suka' },
  { icon: '🛒', title: 'Masuk Keranjang', desc: 'Atur jumlah dan tambahkan ke keranjang' },
  { icon: '📝', title: 'Isi Form', desc: 'Lengkapi data pemesanan' },
  { icon: '📱', title: 'Konfirmasi WA', desc: 'Kirim pesanan via WhatsApp' }
]

function getEmoji(category) {
  const map = { Gorengan: '🍳', Lontong: '🍙', Minuman: '🥤', Paket: '📦' }
  return map[category] || '🍽️'
}

function goToProduct(id) {
  router.push(`/menu/${id}`)
}

function addToCart(product) {
  cartStore.addItem(product, 1)
}

onMounted(() => {
  productStore.fetchProducts()
})
</script>

<style scoped>
.hero-emoji-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
  padding: 2rem;
}

.hero-emoji {
  font-size: 4rem;
  animation: floatEmoji 3s ease-in-out infinite;
  animation-delay: var(--delay);
}

@keyframes floatEmoji {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-12px); }
}

.step-icon {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: linear-gradient(135deg, #FFF3E0, #FFE0B2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  transition: transform 0.3s ease;
}

.step-icon:hover {
  transform: scale(1.1);
}

.accordion-button:not(.collapsed) {
  background-color: rgba(232, 117, 26, 0.08);
  color: var(--ukk-orange-dark);
  box-shadow: none;
}

.accordion-button:focus {
  box-shadow: 0 0 0 3px rgba(232, 117, 26, 0.15);
}
</style>
