<template>
  <footer class="footer-ukk" id="footer">
    <div class="container">
      <div class="row g-4">
        <div class="col-lg-4">
          <div class="footer-brand mb-3">🍳 Usaha Kecil Kecilan</div>
          <p class="small mb-3" style="max-width:320px">
            Jajanan rumahan yang hangat dan siap dipesan. Gorengan, lontong, jajanan, dan paket Ramadan untuk keluarga.
          </p>
          <div class="d-flex gap-2">
            <a :href="waLinkPrimary" target="_blank" class="btn btn-whatsapp btn-sm">
              <i class="bi bi-whatsapp me-1"></i> WhatsApp 1
            </a>
            <a :href="waLinkSecondary" target="_blank" class="btn btn-whatsapp btn-sm">
              <i class="bi bi-whatsapp me-1"></i> WhatsApp 2
            </a>
          </div>
        </div>

        <div class="col-lg-2 col-md-4">
          <h6 class="text-white fw-bold mb-3">Menu</h6>
          <ul class="list-unstyled small">
            <li class="mb-2"><router-link to="/">Beranda</router-link></li>
            <li class="mb-2"><router-link to="/menu">Menu</router-link></li>
            <li class="mb-2"><router-link to="/ramadan">Paket Ramadan</router-link></li>
            <li class="mb-2"><router-link to="/faq">FAQ</router-link></li>
          </ul>
        </div>

        <div class="col-lg-3 col-md-4">
          <h6 class="text-white fw-bold mb-3">Cara Pesan</h6>
          <ul class="list-unstyled small">
            <li class="mb-2">📋 Pilih menu yang diinginkan</li>
            <li class="mb-2">🛒 Masukkan ke keranjang</li>
            <li class="mb-2">📝 Isi form pemesanan</li>
            <li class="mb-2">📱 Konfirmasi via WhatsApp</li>
          </ul>
        </div>

        <div class="col-lg-3 col-md-4">
          <h6 class="text-white fw-bold mb-3">Kontak</h6>
          <ul class="list-unstyled small">
            <li class="mb-2"><i class="bi bi-whatsapp me-2"></i>{{ formattedPrimary }}</li>
            <li class="mb-2"><i class="bi bi-whatsapp me-2"></i>{{ formattedSecondary }}</li>
            <li class="mb-2"><i class="bi bi-clock me-2"></i>Setiap hari, 08:00 - 20:00</li>
          </ul>
        </div>
      </div>

      <hr class="my-4" style="border-color: rgba(255,255,255,0.15)">
      <div class="text-center small" style="opacity:0.6">
        &copy; {{ currentYear }} Usaha Kecil Kecilan. Dibuat dengan ❤️
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
import { generateWhatsAppLink, getWhatsAppNumber } from '../../utils/whatsapp'

const currentYear = new Date().getFullYear()
const waLinkPrimary = computed(() => generateWhatsAppLink('Halo, saya ingin bertanya.', 'primary'))
const waLinkSecondary = computed(() => generateWhatsAppLink('Halo, saya ingin bertanya.', 'secondary'))

const formattedPrimary = computed(() => {
  const num = getWhatsAppNumber('primary')
  return '+' + num
})
const formattedSecondary = computed(() => {
  const num = getWhatsAppNumber('secondary')
  return '+' + num
})
</script>
