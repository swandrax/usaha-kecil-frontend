<template>
  <div class="order-page py-5">
    <div class="container">
      <div class="text-center mb-5">
        <div class="section-divider mx-auto"></div>
        <h1 class="section-title">Pesanan Saya</h1>
        <p class="section-subtitle">Lacak status pesanan Anda</p>
      </div>

      <div v-if="orderStore.loading" class="text-center py-5">
        <div class="spinner-border text-warning"></div>
      </div>

      <div v-else-if="orderStore.orders.length === 0" class="empty-state">
        <div class="empty-state-icon">📋</div>
        <h5 class="empty-state-title">Belum Ada Pesanan</h5>
        <p class="empty-state-text">Yuk mulai pesan jajanan favoritmu!</p>
        <router-link to="/menu" class="btn btn-primary mt-3">Lihat Menu</router-link>
      </div>

      <div v-else class="row g-3">
        <div v-for="order in orderStore.orders" :key="order.id" class="col-12">
          <router-link :to="`/order/${order.id}`" class="text-decoration-none">
            <div class="card hover-lift p-3">
              <div class="d-flex justify-content-between align-items-center">
                <div>
                  <h6 class="fw-bold mb-1">Pesanan #{{ order.id }}</h6>
                  <span class="text-muted small">{{ formatDateTime(order.createdAt) }}</span>
                </div>
                <div class="text-end">
                  <span class="badge badge-status" :class="getStatusBadgeClass(order.status)">
                    {{ formatOrderStatus(order.status) }}
                  </span>
                  <div class="fw-bold text-orange mt-1">{{ formatRupiah(order.total) }}</div>
                </div>
              </div>
            </div>
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useOrderStore } from '../../stores/orderStore'
import { formatRupiah, formatDateTime, formatOrderStatus, getStatusBadgeClass } from '../../utils/formatters'

const orderStore = useOrderStore()

onMounted(() => {
  orderStore.fetchOrders()
})
</script>
