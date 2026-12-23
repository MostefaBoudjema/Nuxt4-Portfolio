<script setup>
import ProjectCaseStudy from "@/components/projects/ProjectCaseStudy.vue";
import ProjectRelatedProjects from "@/components/projects/ProjectRelatedProjects.vue";
import ProjectSkeleton from "@/components/projects/ProjectSkeleton.vue";
import NotFoundState from "@/components/shared/NotFoundState.vue";

import { computed } from "vue";
import { useRoute } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { useHead } from '#imports'
import { useJsonLd } from '~/composables/useJsonLd'

const route = useRoute();
const { t } = useI18n();
const { useProjectJsonLd } = useJsonLd();

const projectLink = computed(() => {
  const param = route.params.link;
  return Array.isArray(param) ? param[0] : param;
});

const { data: projectData, pending: projectPending } = await useFetch(
  () => `/api/v1/projects/${projectLink.value}`,
  {
    lazy: true,
    immediate: Boolean(projectLink.value),
    watch: [projectLink],
  }
);
const { data: relatedProject, pending: relatedPending } = await useFetch('/api/v1/related-projects', {
  lazy: true
});

const project = computed(() => projectData.value ?? null);

useHead(() => ({
  title: project.value 
    ? `${project.value.title || project.value.name || 'Project'} - ${t('Mostefa Boudjema')}`
    : `${t('Mostefa Boudjema')}`
}));

useProjectJsonLd(() => project.value);
</script>

<template>
    <div class="container mx-auto sm:mt-20 px-4">
        <!-- Skeleton Loading -->
        <ProjectSkeleton v-if="projectPending" />

        <!-- Project content -->
        <template v-else-if="project">
            <!-- High-converting Case Study layout for all projects -->
            <ProjectCaseStudy :project="project" />

            <div class="block sm:flex gap-0 sm:gap-10 mt-14 sm:mt-20 border-t border-gray-200/80 dark:border-gray-800/80 pt-12">
                <!-- Project related projects -->
                <ProjectRelatedProjects v-if="!relatedPending" :relatedProject="relatedProject" />
                <div v-else class="w-full">
                    <div class="h-10 w-48 bg-gray-200 dark:bg-gray-700 animate-pulse mb-10 rounded"></div>
                    <div class="grid grid-cols-1 sm:grid-cols-4 sm:gap-10 mt-12">
                        <div v-for="i in 4" :key="i" class="h-40 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-xl"></div>
                    </div>
                </div>
            </div>
        </template>

        <!-- Not Found State -->
        <NotFoundState 
          v-else 
          type="project"
        />
    </div>
</template>

<style scoped></style>
