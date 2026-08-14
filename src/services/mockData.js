/**
 * Mock Data Layer
 * Used when VITE_USE_MOCK=true (no backend available)
 * Toggle via environment variable — zero impact on production code
 */

export const mockProducts = [
  {
    id: 1,
    name: 'Risol Mayo',
    category: 'Gorengan',
    description: 'Risol isi ragout sayuran dengan saus mayo, renyah di luar lembut di dalam.',
    price: 3000,
    stock: 50,
    unit: 'pcs',
    image: null,
    status: 'active',
    available: true,
    tags: ['populer', 'gorengan'],
    sold: 245
  },
  {
    id: 2,
    name: 'Lontong Isi Sayur',
    category: 'Lontong',
    description: 'Lontong lembut berisi sayuran segar dengan bumbu rempah khas.',
    price: 5000,
    stock: 30,
    unit: 'pcs',
    image: null,
    status: 'active',
    available: true,
    tags: ['lontong', 'sayuran'],
    sold: 180
  },
  {
    id: 3,
    name: 'Lontong Isi Oncom',
    category: 'Lontong',
    description: 'Lontong berisi oncom yang dibumbui khas Sunda, gurih dan nikmat.',
    price: 5000,
    stock: 25,
    unit: 'pcs',
    image: null,
    status: 'active',
    available: true,
    tags: ['lontong', 'oncom'],
    sold: 150
  },
  {
    id: 4,
    name: 'Bakwan Sayur',
    category: 'Gorengan',
    description: 'Bakwan renyah berisi sayuran wortel, kol, dan tauge. Cocok untuk camilan.',
    price: 2000,
    stock: 80,
    unit: 'pcs',
    image: null,
    status: 'active',
    available: true,
    tags: ['populer', 'gorengan'],
    sold: 320
  },
  {
    id: 5,
    name: 'Tempe Goreng',
    category: 'Gorengan',
    description: 'Tempe goreng tipis berbumbu, renyah dan gurih. Favorit sepanjang masa.',
    price: 1500,
    stock: 100,
    unit: 'pcs',
    image: null,
    status: 'active',
    available: true,
    tags: ['populer', 'gorengan'],
    sold: 410
  },
  {
    id: 6,
    name: 'Tahu Isi',
    category: 'Gorengan',
    description: 'Tahu goreng berisi sayuran dan bihun, disajikan dengan sambal dan kecap.',
    price: 2500,
    stock: 60,
    unit: 'pcs',
    image: null,
    status: 'active',
    available: true,
    tags: ['populer', 'gorengan'],
    sold: 290
  },
  {
    id: 7,
    name: 'Pisang Goreng',
    category: 'Gorengan',
    description: 'Pisang raja goreng dengan balutan tepung renyah. Manis dan legit.',
    price: 2000,
    stock: 70,
    unit: 'pcs',
    image: null,
    status: 'active',
    available: true,
    tags: ['populer', 'gorengan', 'manis'],
    sold: 380
  },
  {
    id: 8,
    name: 'Aneka Gorengan',
    category: 'Paket',
    description: 'Paket campuran gorengan: bakwan, tempe, tahu isi, risol. Isi 8 pcs.',
    price: 15000,
    stock: 20,
    unit: 'paket',
    image: null,
    status: 'active',
    available: true,
    tags: ['paket', 'gorengan'],
    sold: 95
  },
  {
    id: 9,
    name: 'Kolak Pisang',
    category: 'Minuman',
    description: 'Kolak pisang dengan kuah santan manis dan pandan. Segar untuk berbuka.',
    price: 8000,
    stock: 40,
    unit: 'porsi',
    image: null,
    status: 'active',
    available: true,
    tags: ['ramadan', 'minuman', 'manis'],
    sold: 120
  },
  {
    id: 10,
    name: 'Biji Salak',
    category: 'Minuman',
    description: 'Biji salak dengan kuah santan dan gula merah. Favorit saat Ramadan.',
    price: 7000,
    stock: 35,
    unit: 'porsi',
    image: null,
    status: 'active',
    available: true,
    tags: ['ramadan', 'minuman', 'manis'],
    sold: 100
  }
]

export const mockBundles = [
  {
    id: 1,
    name: 'Paket Berbuka',
    description: 'Paket lengkap untuk berbuka puasa. Gorengan + kolak.',
    price: 25000,
    items: [
      { productId: 1, name: 'Risol Mayo', quantity: 2, price: 3000 },
      { productId: 4, name: 'Bakwan Sayur', quantity: 2, price: 2000 },
      { productId: 6, name: 'Tahu Isi', quantity: 2, price: 2500 },
      { productId: 9, name: 'Kolak Pisang', quantity: 1, price: 8000 }
    ],
    image: null,
    category: 'ramadan',
    available: true,
    forPersons: '2-3 orang'
  },
  {
    id: 2,
    name: 'Paket Takjil',
    description: 'Paket takjil ringan untuk buka puasa bersama.',
    price: 20000,
    items: [
      { productId: 7, name: 'Pisang Goreng', quantity: 4, price: 2000 },
      { productId: 5, name: 'Tempe Goreng', quantity: 4, price: 1500 },
      { productId: 10, name: 'Biji Salak', quantity: 1, price: 7000 }
    ],
    image: null,
    category: 'ramadan',
    available: true,
    forPersons: '3-4 orang'
  },
  {
    id: 3,
    name: 'Paket Keluarga',
    description: 'Paket besar untuk keluarga. Isi lengkap semua jenis gorengan dan minuman.',
    price: 50000,
    items: [
      { productId: 1, name: 'Risol Mayo', quantity: 4, price: 3000 },
      { productId: 4, name: 'Bakwan Sayur', quantity: 4, price: 2000 },
      { productId: 5, name: 'Tempe Goreng', quantity: 4, price: 1500 },
      { productId: 6, name: 'Tahu Isi', quantity: 4, price: 2500 },
      { productId: 7, name: 'Pisang Goreng', quantity: 4, price: 2000 },
      { productId: 9, name: 'Kolak Pisang', quantity: 2, price: 8000 }
    ],
    image: null,
    category: 'ramadan',
    available: true,
    forPersons: '5-7 orang'
  },
  {
    id: 4,
    name: 'Paket Custom',
    description: 'Pilih sendiri isi paket sesuai selera. Harga menyesuaikan.',
    price: 0,
    items: [],
    image: null,
    category: 'custom',
    available: true,
    forPersons: 'Sesuai pesanan',
    isCustom: true
  }
]

export const mockCategories = [
  { id: 1, name: 'Gorengan', icon: '🍳', count: 5 },
  { id: 2, name: 'Lontong', icon: '🍙', count: 2 },
  { id: 3, name: 'Minuman', icon: '🥤', count: 2 },
  { id: 4, name: 'Paket', icon: '📦', count: 1 }
]

export const mockFAQ = [
  {
    id: 1,
    question: 'Bagaimana cara memesan?',
    answer: 'Pilih produk yang diinginkan, masukkan ke keranjang, isi form pemesanan, lalu konfirmasi via WhatsApp. Kami akan menghubungi Anda untuk konfirmasi ketersediaan.'
  },
  {
    id: 2,
    question: 'Berapa minimum order?',
    answer: 'Tidak ada minimum order. Anda bisa memesan mulai dari 1 pcs. Untuk paket Ramadan, minimum order sesuai isi paket.'
  },
  {
    id: 3,
    question: 'Apakah bisa delivery?',
    answer: 'Bisa! Kami melayani pickup (ambil sendiri) dan delivery. Untuk delivery, tersedia di area sekitar dengan ongkir sesuai jarak.'
  },
  {
    id: 4,
    question: 'Bagaimana cara pembayaran?',
    answer: 'Kami menerima pembayaran Cash, Transfer Bank, dan QRIS. Pembayaran dikonfirmasi setelah order disetujui.'
  },
  {
    id: 5,
    question: 'Apakah bisa pre-order untuk Ramadan?',
    answer: 'Tentu! Kami menyediakan paket Ramadan yang bisa di-pre-order. Silakan pesan minimal H-1 untuk memastikan ketersediaan.'
  },
  {
    id: 6,
    question: 'Berapa lama pesanan siap?',
    answer: 'Pesanan reguler siap dalam 30-60 menit. Untuk pesanan besar atau pre-order, waktu disesuaikan dan dikonfirmasi saat order.'
  }
]

export const mockPaymentMethods = [
  { id: 'cash', name: 'Cash', icon: 'bi-cash-stack', description: 'Bayar tunai saat pengambilan' },
  { id: 'transfer', name: 'Transfer Bank', icon: 'bi-bank', description: 'Transfer ke rekening bank kami' },
  { id: 'qris', name: 'QRIS', icon: 'bi-qr-code', description: 'Scan QRIS untuk pembayaran' },
  { id: 'debit', name: 'Debit', icon: 'bi-credit-card', description: 'Pembayaran dengan kartu debit' },
  { id: 'va', name: 'Virtual Account', icon: 'bi-wallet2', description: 'Bayar via Virtual Account' }
]

export const mockAnalytics = {
  totalOrders: 156,
  totalRevenue: 4680000,
  totalCustomers: 89,
  productsSold: 1245,
  averageOrderValue: 30000,
  ordersPending: 5,
  ordersCompleted: 142,
  topProducts: [
    { name: 'Tempe Goreng', sold: 410 },
    { name: 'Pisang Goreng', sold: 380 },
    { name: 'Bakwan Sayur', sold: 320 },
    { name: 'Tahu Isi', sold: 290 },
    { name: 'Risol Mayo', sold: 245 }
  ],
  salesPerDay: [
    { date: '2025-03-01', total: 450000, orders: 15 },
    { date: '2025-03-02', total: 520000, orders: 18 },
    { date: '2025-03-03', total: 380000, orders: 12 },
    { date: '2025-03-04', total: 610000, orders: 22 },
    { date: '2025-03-05', total: 490000, orders: 16 },
    { date: '2025-03-06', total: 720000, orders: 25 },
    { date: '2025-03-07', total: 550000, orders: 19 }
  ]
}

/**
 * Simulate API delay
 */
export function mockDelay(ms = 500) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

/**
 * Check if mock mode is enabled
 */
export function isMockMode() {
  return import.meta.env.VITE_USE_MOCK === 'true'
}
