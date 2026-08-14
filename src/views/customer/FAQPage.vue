<template>
  <div class="faq-page py-5">
    <div class="container">
      <div class="text-center mb-5">
        <div class="section-divider mx-auto"></div>
        <h1 class="section-title">Pertanyaan Umum (FAQ)</h1>
        <p class="section-subtitle">Temukan jawaban untuk pertanyaan Anda</p>
      </div>

      <div class="row justify-content-center">
        <div class="col-lg-8">
          <div class="accordion" id="faqAccordionFull">
            <div v-for="(faq, i) in faqs" :key="faq.id" class="accordion-item border-0 mb-2 rounded-3 overflow-hidden">
              <h2 class="accordion-header">
                <button
                  class="accordion-button fw-semibold"
                  :class="{ collapsed: i !== 0 }"
                  type="button"
                  data-bs-toggle="collapse"
                  :data-bs-target="'#faqFull-' + faq.id"
                >
                  {{ faq.question }}
                </button>
              </h2>
              <div :id="'faqFull-' + faq.id" class="accordion-collapse collapse" :class="{ show: i === 0 }" data-bs-parent="#faqAccordionFull">
                <div class="accordion-body text-muted">{{ faq.answer }}</div>
              </div>
            </div>
          </div>

          <div class="text-center mt-5">
            <p class="text-muted">Masih ada pertanyaan?</p>
            <router-link to="/ai" class="btn btn-primary me-2">
              <i class="bi bi-robot me-2"></i>Tanya AI Assistant
            </router-link>
            <a :href="waLink" target="_blank" class="btn btn-whatsapp">
              <i class="bi bi-whatsapp me-2"></i>Hubungi Kami
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { mockFAQ } from '../../services/mockData'
import { generateWhatsAppLink } from '../../utils/whatsapp'

const faqs = mockFAQ
const waLink = computed(() => generateWhatsAppLink('Halo, saya ingin bertanya.'))
</script>

<style scoped>
.accordion-button:not(.collapsed) {
  background-color: rgba(232, 117, 26, 0.08);
  color: var(--ukk-orange-dark);
  box-shadow: none;
}
.accordion-button:focus {
  box-shadow: 0 0 0 3px rgba(232, 117, 26, 0.15);
}
</style>
