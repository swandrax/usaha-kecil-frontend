<template>
  <div class="cashier-layout d-flex">
    <!-- Sidebar -->
    <aside class="sidebar" :class="{ show: sidebarOpen }">
      <div class="sidebar-brand d-flex align-items-center">
        <i class="bi bi-shop text-orange me-2" style="font-size:1.4rem"></i>
        <span class="fw-bold" style="font-family:var(--ukk-font-heading)">Kasir Panel</span>
      </div>
      <nav class="nav flex-column py-2">
        <router-link to="/cashier/dashboard" class="nav-link" @click="closeSidebar">
          <i class="bi bi-grid-1x2-fill"></i> Dashboard
        </router-link>
        <router-link to="/cashier/orders" class="nav-link" @click="closeSidebar">
          <i class="bi bi-receipt"></i> Pesanan Masuk
        </router-link>
        <router-link to="/cashier/products" class="nav-link" @click="closeSidebar">
          <i class="bi bi-box-seam-fill"></i> Produk & Stok
        </router-link>
        <router-link to="/cashier/customers" class="nav-link" @click="closeSidebar">
          <i class="bi bi-people-fill"></i> Customer
        </router-link>
        <router-link to="/cashier/analytics" class="nav-link" @click="closeSidebar">
          <i class="bi bi-graph-up-arrow"></i> Ringkasan
        </router-link>
        <router-link to="/cashier/ai" class="nav-link" @click="closeSidebar">
          <i class="bi bi-robot"></i> AI Assistant
        </router-link>
        <hr class="mx-3 my-2">
        <router-link to="/" class="nav-link" @click="closeSidebar">
          <i class="bi bi-house-fill"></i> Ke Beranda
        </router-link>
        <a href="#" class="nav-link" @click.prevent="handleLogout">
          <i class="bi bi-box-arrow-left"></i> Logout
        </a>
      </nav>
    </aside>

    <div v-if="sidebarOpen" class="sidebar-overlay" @click="closeSidebar"></div>

    <div class="main-content flex-grow-1">
      <div class="topbar d-flex align-items-center justify-content-between px-4 py-3 bg-white border-bottom">
        <button class="btn btn-link d-lg-none p-0" @click="toggleSidebar">
          <i class="bi bi-list" style="font-size:1.5rem"></i>
        </button>
        <div class="d-flex align-items-center gap-3 ms-auto">
          <div class="position-relative">
            <i class="bi bi-bell" style="font-size:1.2rem; cursor:pointer"></i>
            <span v-if="notificationStore.unreadCount > 0" class="cart-badge">{{ notificationStore.unreadCount }}</span>
          </div>
          <span class="fw-semibold text-muted small">{{ authStore.userName || 'Kasir' }}</span>
        </div>
      </div>
      <div class="p-4">
        <router-view />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/authStore'
import { useNotificationStore } from '../stores/notificationStore'

const authStore = useAuthStore()
const notificationStore = useNotificationStore()
const router = useRouter()
const sidebarOpen = ref(false)

function toggleSidebar() { sidebarOpen.value = !sidebarOpen.value }
function closeSidebar() { sidebarOpen.value = false }

async function handleLogout() {
  await authStore.logout()
  router.push('/login')
}
</script>

<style scoped>
.sidebar-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.4);
  z-index: 1035;
}
.topbar {
  position: sticky;
  top: 0;
  z-index: 1020;
}
</style>
