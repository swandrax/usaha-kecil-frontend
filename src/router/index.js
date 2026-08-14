import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/authStore'

// Layouts
import DefaultLayout from '../layouts/DefaultLayout.vue'
import AdminLayout from '../layouts/AdminLayout.vue'
import CashierLayout from '../layouts/CashierLayout.vue'

const routes = [
  // ========== CUSTOMER ROUTES ==========
  {
    path: '/',
    component: DefaultLayout,
    children: [
      {
        path: '',
        name: 'home',
        component: () => import('../views/customer/HomePage.vue'),
        meta: { title: 'Beranda' }
      },
      {
        path: 'menu',
        name: 'menu',
        component: () => import('../views/customer/MenuPage.vue'),
        meta: { title: 'Menu' }
      },
      {
        path: 'menu/:id',
        name: 'product-detail',
        component: () => import('../views/customer/ProductDetailPage.vue'),
        meta: { title: 'Detail Produk' }
      },
      {
        path: 'cart',
        name: 'cart',
        component: () => import('../views/customer/CartPage.vue'),
        meta: { title: 'Keranjang' }
      },
      {
        path: 'checkout',
        name: 'checkout',
        component: () => import('../views/customer/CheckoutPage.vue'),
        meta: { title: 'Checkout' }
      },
      {
        path: 'payment/qris/:id',
        name: 'payment-qris',
        component: () => import('../views/customer/PaymentQRIS.vue'),
        meta: { title: 'Pembayaran QRIS' }
      },
      {
        path: 'order',
        name: 'order',
        component: () => import('../views/customer/OrderPage.vue'),
        meta: { title: 'Pesanan Saya' }
      },
      {
        path: 'order/:id',
        name: 'order-detail',
        component: () => import('../views/customer/OrderDetailPage.vue'),
        meta: { title: 'Detail Pesanan' }
      },
      {
        path: 'ramadan',
        name: 'ramadan',
        component: () => import('../views/customer/RamadanPage.vue'),
        meta: { title: 'Paket Ramadan' }
      },
      {
        path: 'faq',
        name: 'faq',
        component: () => import('../views/customer/FAQPage.vue'),
        meta: { title: 'FAQ' }
      },
      {
        path: 'ai',
        name: 'ai-customer',
        component: () => import('../views/customer/AIChatPage.vue'),
        meta: { title: 'AI Assistant' }
      }
    ]
  },

  // ========== AUTH ROUTES ==========
  {
    path: '/login',
    name: 'login',
    component: () => import('../views/auth/LoginPage.vue'),
    meta: { title: 'Login', guest: true }
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('../views/auth/RegisterPage.vue'),
    meta: { title: 'Register', guest: true }
  },
  {
    path: '/forgot-password',
    name: 'forgot-password',
    component: () => import('../views/auth/ForgotPasswordPage.vue'),
    meta: { title: 'Lupa Password', guest: true }
  },

  // ========== ADMIN ROUTES ==========
  {
    path: '/admin',
    component: AdminLayout,
    meta: { requiresAuth: true, role: 'ADMIN' },
    children: [
      {
        path: '',
        redirect: '/admin/dashboard'
      },
      {
        path: 'dashboard',
        name: 'admin-dashboard',
        component: () => import('../views/admin/AdminDashboard.vue'),
        meta: { title: 'Admin Dashboard' }
      },
      {
        path: 'products',
        name: 'admin-products',
        component: () => import('../views/admin/AdminProducts.vue'),
        meta: { title: 'Kelola Produk' }
      },
      {
        path: 'orders',
        name: 'admin-orders',
        component: () => import('../views/admin/AdminOrders.vue'),
        meta: { title: 'Kelola Pesanan' }
      },
      {
        path: 'customers',
        name: 'admin-customers',
        component: () => import('../views/admin/AdminCustomers.vue'),
        meta: { title: 'Kelola Customer' }
      },
      {
        path: 'bundles',
        name: 'admin-bundles',
        component: () => import('../views/admin/AdminBundles.vue'),
        meta: { title: 'Kelola Paket' }
      },
      {
        path: 'payments',
        name: 'admin-payments',
        component: () => import('../views/admin/AdminPayments.vue'),
        meta: { title: 'Kelola Pembayaran' }
      },
      {
        path: 'analytics',
        name: 'admin-analytics',
        component: () => import('../views/admin/AdminAnalytics.vue'),
        meta: { title: 'Analitik' }
      },
      {
        path: 'settings',
        name: 'admin-settings',
        component: () => import('../views/admin/AdminSettings.vue'),
        meta: { title: 'Pengaturan' }
      }
    ]
  },

  // ========== CASHIER ROUTES ==========
  {
    path: '/cashier',
    component: CashierLayout,
    meta: { requiresAuth: true, role: 'CASHIER' },
    children: [
      {
        path: '',
        redirect: '/cashier/dashboard'
      },
      {
        path: 'dashboard',
        name: 'cashier-dashboard',
        component: () => import('../views/cashier/CashierDashboard.vue'),
        meta: { title: 'Kasir Dashboard' }
      },
      {
        path: 'orders',
        name: 'cashier-orders',
        component: () => import('../views/cashier/CashierOrders.vue'),
        meta: { title: 'Pesanan Masuk' }
      },
      {
        path: 'customers',
        name: 'cashier-customers',
        component: () => import('../views/cashier/CashierCustomers.vue'),
        meta: { title: 'Daftar Customer' }
      },
      {
        path: 'products',
        name: 'cashier-products',
        component: () => import('../views/cashier/CashierProducts.vue'),
        meta: { title: 'Produk & Stok' }
      },
      {
        path: 'analytics',
        name: 'cashier-analytics',
        component: () => import('../views/cashier/CashierAnalytics.vue'),
        meta: { title: 'Ringkasan Harian' }
      },
      {
        path: 'ai',
        name: 'cashier-ai',
        component: () => import('../views/cashier/CashierAI.vue'),
        meta: { title: 'AI Assistant' }
      }
    ]
  },

  // ========== 404 ==========
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('../views/NotFound.vue'),
    meta: { title: 'Halaman Tidak Ditemukan' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0 }
  }
})

// Navigation Guards
router.beforeEach((to, from, next) => {
  // Set page title
  const appName = import.meta.env.VITE_APP_NAME || 'Usaha Kecil Kecilan'
  document.title = to.meta.title ? `${to.meta.title} — ${appName}` : appName

  const authStore = useAuthStore()

  // Guest-only routes (login, register)
  if (to.meta.guest && authStore.isAuthenticated) {
    return next({ name: 'home' })
  }

  // Protected routes
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return next({ name: 'login', query: { redirect: to.fullPath } })
  }

  // Role-based access
  if (to.meta.role) {
    const role = authStore.userRole
    if (to.meta.role === 'ADMIN' && role !== 'ADMIN') {
      return next({ name: 'home' })
    }
    if (to.meta.role === 'CASHIER' && role !== 'CASHIER' && role !== 'ADMIN') {
      return next({ name: 'home' })
    }
  }

  next()
})

export default router
