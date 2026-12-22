<template>
    <a
        id="whatsapp"
        :href="whatsappLink"
        data-aos="fade-up"
        target="_blank"
        class="flex items-center gap-2.5 sm:gap-3 rounded-full transition-all duration-300 bg-[#25D366] hover:bg-[#20bd5a] px-4 py-2 sm:px-5 sm:py-2.5 shadow-lg shadow-emerald-500/25"
    >
        <span class="text-white text-xs sm:text-sm font-medium whitespace-nowrap">
            {{ t('ask_a_question') }}
        </span>
        <svg
            class="w-5 h-5 sm:w-6 sm:h-6 text-white shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
        >
            <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
            <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
        </svg>
    </a>
</template>

<script setup>
import settings from "~/configs";
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

const { locale, t } = useI18n({ inheritLocale: true, useScope: 'global' });
const whatsappNumber = settings.whatsappNumber; 

const whatsappMessage = computed(() => {
  if (locale.value === 'ar') return encodeURIComponent("مرحباً، أنا مهتم بالحصول على استشارة مجانية.");
  if (locale.value === 'fr') return encodeURIComponent("Bonjour, je suis intéressé par une consultation gratuite.");
  return encodeURIComponent("Hello, I am interested in a free consultation.");
});
const whatsappLink = computed(() => `https://wa.me/${whatsappNumber}?text=${whatsappMessage.value}`); 
const whatsappImag = settings.whatsapp; 
</script>


<style scoped>
#whatsapp {
	z-index: 99;
	position: fixed;
	bottom: 16px;
	left: 16px;
	will-change: transform;
	transform: translateZ(0);
}

#whatsapp:hover {
    transform: translateY(-4px);
}
</style>