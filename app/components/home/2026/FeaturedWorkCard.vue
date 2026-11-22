<template>
  <NuxtLink
    :to="localePath(`/projects/${project.link}`)"
    class="group rounded-2xl border border-ternary-light/60 dark:border-ternary-dark/80 bg-white/60 dark:bg-ternary-dark/40 backdrop-blur overflow-hidden shadow-sm hover:shadow-lg transition"
  >
    <div class="relative">
      <NuxtImg
        :src="project.img"
        :alt="t(project.title)"

        class="w-full h-52 object-cover object-top group-hover:scale-[1.02] transition-transform will-change-transform"
      />

      <div class="absolute inset-0 bg-gradient-to-t from-black/40 via-black/0 to-black/0"></div>

      <div class="absolute left-4 right-4 bottom-4 flex items-center justify-between gap-3">
        <span class="inline-flex items-center rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-gray-900">
          {{ t(project.category) }}
        </span>
        <span class="inline-flex items-center gap-1 rounded-full bg-black/50 px-3 py-1 text-xs font-medium text-white">
          {{ t('View Case Study') }}
        </span>
      </div>
    </div>

    <div class="p-5">
      <h3 class="text-lg font-semibold text-primary-dark dark:text-primary-light line-clamp-2">
        {{ t(project.title) }}
      </h3>

      <div class="mt-4 flex flex-wrap gap-2">
        <span
          v-for="img in (project.smallImages || []).slice(0, 4)"
          :key="img.alt"
          class="inline-flex items-center gap-2 rounded-full border border-ternary-light/60 dark:border-ternary-dark/70 px-3 py-1 text-xs text-ternary-dark/80 dark:text-ternary-light/80"
        >
          <NuxtImg :src="img.src" :alt="img.alt" width="18" height="18" class="h-4 w-4 object-contain" />
          <span class="capitalize">{{ img.alt }}</span>
        </span>
      </div>
    </div>
  </NuxtLink>
</template>

<script setup>
import { useI18n } from 'vue-i18n';
import { useLocalePath } from '#i18n';

defineProps({
  project: {
    type: Object,
    required: true,
  },
});

const { t } = useI18n({ inheritLocale: true, useScope: 'global' });
const localePath = useLocalePath();
</script>
