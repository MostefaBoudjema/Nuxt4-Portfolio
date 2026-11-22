<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { useLocalePath } from '#i18n';
import FeaturedWorkCard from './FeaturedWorkCard.vue';

import settings from '@/configs';

const props = defineProps({
  limit: { type: Number, default: 6 },
});

const { t } = useI18n({ inheritLocale: true, useScope: 'global' });
const localePath = useLocalePath();

const { data: projects, pending } = await useFetch('/api/v1/projects', {
  lazy: true
});


const featuredProjects = computed(() => {
  if (pending.value || !projects.value) return [];
  const selectedIds = settings.home_list || [];
  const filtered = (projects.value || []).filter((p) => selectedIds.includes(p.id) && !p.hide);


  const sorted = filtered.sort((a, b) => {
    const aIndex = selectedIds.indexOf(a.id);
    const bIndex = selectedIds.indexOf(b.id);
    return aIndex - bIndex;
  });

  return sorted.slice(0, props.limit);
});
</script>

<template>
  <section class="px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
    <div class="sm:container sm:mx-auto">
      <div class="flex items-end justify-between gap-6 mb-10">
        <div>
          <h2 class="text-2xl sm:text-3xl font-bold text-primary-dark dark:text-primary-light">
            {{ t('Solutions Built for Real Business Results') }}
          </h2>
          <p class="mt-2 text-sm sm:text-base text-ternary-dark/50 dark:text-ternary-light/50 max-w-xl">
            {{ t('FeaturedWorkSubtext') }}
          </p>
        </div>

        <NuxtLink
          :to="localePath('/Projects')"
          class="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-primary-dark dark:text-primary-light hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-150 shrink-0"
        >
          {{ t('See All Results') }}
          <span aria-hidden="true">→</span>
        </NuxtLink>
      </div>

   <div class="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8" ref="projectsGridRef">
      <!-- Loading Skeletons -->
      <template v-if="pending">
        <div v-for="i in 6" :key="i" class="rounded-2xl border border-ternary-light/60 dark:border-ternary-dark/80 bg-white/60 dark:bg-ternary-dark/40 p-0 overflow-hidden">
          <ReusableSkeleton height="h-52" rounded="rounded-none" />
          <div class="p-5">
            <ReusableSkeleton width="w-3/4" height="h-6" class="mb-4" />
            <div class="flex gap-2">
              <ReusableSkeleton width="w-16" height="h-6" rounded="rounded-full" />
              <ReusableSkeleton width="w-16" height="h-6" rounded="rounded-full" />
            </div>
          </div>
        </div>
      </template>

      <!-- Real Content -->
      <template v-else>
        <FeaturedWorkCard
          v-for="project in featuredProjects"
          :key="project.id"
          :project="project"
        />
      </template>
    </div>

    <div class="mt-8 sm:hidden">
      <NuxtLink
        :to="localePath('/Projects')"
        class="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white px-5 py-3 font-medium shadow-sm transition"
      >
        {{ t('See All Results') }}
        
      </NuxtLink>
    </div>
    </div>
  </section>
</template>

<style scoped></style>
