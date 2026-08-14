import { createI18n } from 'vue-i18n'

const messages = {
  id: {
    navbar: {
      home: 'Beranda',
      menu: 'Menu',
      ramadan: 'Ramadan',
      faq: 'FAQ',
      search: 'Cari',
      login: 'Masuk',
      register: 'Daftar',
      logout: 'Keluar',
      dashboard: 'Dashboard',
      cart: 'Keranjang',
      orders: 'Pesanan'
    },
    home: {
      openDaily: 'Buka Setiap Hari',
      heroTitle: 'Jajanan Rumahan,<br><span class="text-orange">Hangat & Siap Dipesan</span>',
      heroSubtitle: 'Pesan gorengan, jajanan, dan paket Ramadan dengan mudah. Langsung dari dapur rumahan kami ke meja Anda.',
      orderNow: 'Pesan Sekarang',
      viewMenu: 'Lihat Menu',
      popularMenu: 'Menu Populer',
      popularDesc: 'Jajanan favorit yang paling banyak dipesan',
      ramadanSpecial: 'Spesial Ramadan',
      ramadanPackage: 'Paket Ramadan',
      ramadanDesc: 'Paket berbuka & takjil untuk keluarga tercinta',
      howToOrder: 'Cara Pesan',
      howToOrderDesc: 'Mudah dan cepat, langsung dari HP kamu',
      faq: 'Pertanyaan Umum',
      faqDesc: 'Jawaban untuk pertanyaan yang sering ditanyakan',
      contact: 'Siap Memesan?',
      contactDesc: 'Hubungi kami langsung via WhatsApp untuk pemesanan cepat',
      addToCart: 'Tambah ke Keranjang',
      viewAll: 'Lihat Semua Menu'
    },
    footer: {
      desc: 'Platform pemesanan jajanan rumahan dan gorengan online terpercaya.',
      links: 'Tautan Cepat',
      contact: 'Hubungi Kami',
      copyright: 'Hak Cipta'
    }
  },
  en: {
    navbar: {
      home: 'Home',
      menu: 'Menu',
      ramadan: 'Ramadan',
      faq: 'FAQ',
      search: 'Search',
      login: 'Login',
      register: 'Register',
      logout: 'Logout',
      dashboard: 'Dashboard',
      cart: 'Cart',
      orders: 'Orders'
    },
    home: {
      openDaily: 'Open Daily',
      heroTitle: 'Homemade Snacks,<br><span class="text-orange">Warm & Ready to Order</span>',
      heroSubtitle: 'Order fried snacks, local treats, and Ramadan packages easily. Direct from our home kitchen to your table.',
      orderNow: 'Order Now',
      viewMenu: 'View Menu',
      popularMenu: 'Popular Menu',
      popularDesc: 'Our most ordered favorite snacks',
      ramadanSpecial: 'Ramadan Special',
      ramadanPackage: 'Ramadan Packages',
      ramadanDesc: 'Iftar and takjil packages for your beloved family',
      howToOrder: 'How to Order',
      howToOrderDesc: 'Fast and easy, straight from your phone',
      faq: 'FAQ',
      faqDesc: 'Answers to frequently asked questions',
      contact: 'Ready to Order?',
      contactDesc: 'Contact us directly via WhatsApp for quick ordering',
      addToCart: 'Add to Cart',
      viewAll: 'View All Menu'
    },
    footer: {
      desc: 'Trusted online ordering platform for homemade and fried snacks.',
      links: 'Quick Links',
      contact: 'Contact Us',
      copyright: 'Copyright'
    }
  }
}

const i18n = createI18n({
  legacy: false, // Set to false to use Composition API
  locale: localStorage.getItem('lang') || 'id', // Default language
  fallbackLocale: 'en',
  messages
})

export default i18n
