<template>
  <nav class="navbar navbar-expand-lg navbar-ukk fixed-top" id="main-navbar">
    <div class="container">
      <router-link to="/" class="navbar-brand d-flex align-items-center">
        <span class="brand-icon">🍳</span>
        <span>Usaha Kecil Kecilan</span>
      </router-link>

      <div class="d-flex align-items-center gap-2 d-lg-none">
        <button class="btn btn-link p-1" @click="toggleDark()">
          <i :class="isDark ? 'bi bi-moon-stars-fill' : 'bi bi-sun-fill'" style="font-size:1.2rem; color:var(--ukk-gray-700)"></i>
        </button>
        <button class="btn btn-link p-1" @click="toggleLocale" style="color:var(--ukk-gray-700); font-weight: bold;">
          {{ locale === 'id' ? 'EN' : 'ID' }}
        </button>
        <!-- Bell icon mobile -->
        <button class="btn btn-link position-relative p-1" @click="handlePushRequest">
          <i class="bi bi-bell" style="font-size:1.2rem; color:var(--ukk-gray-700)"></i>
          <span v-if="notificationStore.unreadCount > 0" class="cart-badge bg-primary">{{ notificationStore.unreadCount }}</span>
        </button>
        <!-- Cart icon mobile -->
        <router-link to="/cart" class="btn btn-link position-relative p-1">
          <i class="bi bi-cart3" style="font-size:1.3rem; color:var(--ukk-gray-700)"></i>
          <span v-if="cartStore.totalItems > 0" class="cart-badge">{{ cartStore.totalItems }}</span>
        </router-link>
        <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <i class="bi bi-list" style="font-size:1.5rem"></i>
        </button>
      </div>

      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav mx-auto">
          <li class="nav-item">
            <router-link to="/" class="nav-link">{{ $t('navbar.home') }}</router-link>
          </li>
          <li class="nav-item">
            <router-link to="/menu" class="nav-link">{{ $t('navbar.menu') }}</router-link>
          </li>
          <li class="nav-item">
            <router-link to="/ramadan" class="nav-link">
              <i class="bi bi-moon-stars-fill me-1" style="font-size:0.85rem"></i>{{ $t('navbar.ramadan') }}
            </router-link>
          </li>
          <li class="nav-item">
            <router-link to="/faq" class="nav-link">{{ $t('navbar.faq') }}</router-link>
          </li>
          <li class="nav-item">
            <router-link to="/ai" class="nav-link">
              <i class="bi bi-robot me-1"></i>AI Assistant
            </router-link>
          </li>
        </ul>

        <div class="d-flex align-items-center gap-2">
          <!-- Dark Mode Toggle Desktop -->
          <button class="btn btn-link p-1 d-none d-lg-inline-flex" @click="toggleDark()">
            <i :class="isDark ? 'bi bi-moon-stars-fill text-warning' : 'bi bi-sun-fill text-warning'" style="font-size:1.2rem;"></i>
          </button>
          
          <!-- Locale Toggle Desktop -->
          <button class="btn btn-link p-1 d-none d-lg-inline-flex text-decoration-none fw-bold" @click="toggleLocale" style="color:var(--ukk-gray-700);">
            {{ locale === 'id' ? 'EN' : 'ID' }}
          </button>

          <!-- Bell desktop -->
          <button class="btn btn-link position-relative d-none d-lg-inline-flex p-1" @click="handlePushRequest">
            <i class="bi bi-bell" style="font-size:1.2rem; color:var(--ukk-gray-700)"></i>
            <span v-if="notificationStore.unreadCount > 0" class="cart-badge bg-primary">{{ notificationStore.unreadCount }}</span>
          </button>

          <!-- Cart desktop -->
          <router-link to="/cart" class="btn btn-link position-relative d-none d-lg-inline-flex p-1">
            <i class="bi bi-cart3" style="font-size:1.3rem; color:var(--ukk-gray-700)"></i>
            <span v-if="cartStore.totalItems > 0" class="cart-badge">{{ cartStore.totalItems }}</span>
          </router-link>

          <!-- WhatsApp -->
          <a :href="waLink" target="_blank" class="btn btn-whatsapp btn-sm d-none d-md-inline-flex align-items-center gap-1">
            <i class="bi bi-whatsapp"></i>
            <span>{{ $t('footer.contact') }}</span>
          </a>

          <!-- Auth -->
          <template v-if="authStore.isAuthenticated">
            <div class="dropdown">
              <button class="btn btn-link dropdown-toggle text-muted fw-semibold small" type="button" data-bs-toggle="dropdown">
                <i class="bi bi-person-circle me-1"></i>{{ authStore.userName }}
              </button>
              <ul class="dropdown-menu dropdown-menu-end">
                <li v-if="authStore.isAdmin">
                  <router-link to="/admin/dashboard" class="dropdown-item"><i class="bi bi-speedometer2 me-2"></i>{{ $t('navbar.dashboard') }}</router-link>
                </li>
                <li v-if="authStore.isCashier">
                  <router-link to="/cashier/dashboard" class="dropdown-item"><i class="bi bi-grid me-2"></i>Kasir</router-link>
                </li>
                <li><router-link to="/order" class="dropdown-item"><i class="bi bi-receipt me-2"></i>{{ $t('navbar.orders') }}</router-link></li>
                <li><hr class="dropdown-divider"></li>
                <li><a href="#" class="dropdown-item" @click.prevent="handleLogout"><i class="bi bi-box-arrow-left me-2"></i>{{ $t('navbar.logout') }}</a></li>
              </ul>
            </div>
          </template>
          <template v-else>
            <router-link to="/login" class="btn btn-outline-primary btn-sm">{{ $t('navbar.login') }}</router-link>
          </template>
        </div>
      </div>
    </div>
  </nav>
  <!-- Spacer for fixed navbar -->
  <div style="height:72px"></div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../../stores/cartStore'
import { useAuthStore } from '../../stores/authStore'
import { useNotificationStore } from '../../stores/notificationStore'
import { generateWhatsAppLink } from '../../utils/whatsapp'
import { useDark, useToggle } from '@vueuse/core'
import { useI18n } from 'vue-i18n'

const { locale } = useI18n()
const cartStore = useCartStore()
const authStore = useAuthStore()
const notificationStore = useNotificationStore()
const router = useRouter()

const isDark = useDark({
  selector: 'html',
  attribute: 'data-bs-theme',
  valueDark: 'dark',
  valueLight: 'light',
})
const toggleDark = useToggle(isDark)

function toggleLocale() {
  locale.value = locale.value === 'id' ? 'en' : 'id'
  localStorage.setItem('lang', locale.value)
}

function handlePushRequest() {
  if (!notificationStore.pushEnabled) {
    notificationStore.requestPushPermission()
  } else {
    // Already enabled, simulate receiving one
    notificationStore.addNotification({
      title: 'Promo Flash Sale!',
      message: 'Diskon 20% untuk pembelian Lontong Isi. Pesan sekarang!'
    })
  }
}

const waLink = computed(() => generateWhatsAppLink('Halo, saya ingin bertanya tentang produk.'))

async function handleLogout() {
  await authStore.logout()
  router.push('/')
}
</script>
