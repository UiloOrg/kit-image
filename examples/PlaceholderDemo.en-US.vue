<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { onBeforeUnmount, onMounted, ref } from 'vue';

import { UImage } from '@uilo/kit-image';

const art = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="320" viewBox="0 0 480 320">` +
    `<defs>` +
    `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">` +
    `<stop offset="0" stop-color="#0F172A"/><stop offset="0.6" stop-color="#6366F1"/><stop offset="1" stop-color="#FBCFE8"/>` +
    `</linearGradient>` +
    `</defs>` +
    `<rect width="480" height="320" fill="url(#sky)"/>` +
    `<circle cx="362" cy="82" r="38" fill="#FEF3C7" opacity="0.9"/>` +
    `<path d="M0 246 118 138 228 246Z" fill="#0F766E"/>` +
    `<path d="M144 246 286 118 432 246Z" fill="#134E4A"/>` +
    `<rect y="246" width="480" height="74" fill="#0B1120"/>` +
    `<ellipse cx="120" cy="288" rx="90" ry="10" fill="#5EEAD4" opacity="0.25"/>` +
    `</svg>`,
)}`;

const blur = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="32" viewBox="0 0 48 32">` +
    `<defs><linearGradient id="blur" x1="0" y1="0" x2="0" y2="1">` +
    `<stop offset="0" stop-color="#0F172A"/><stop offset="1" stop-color="#818CF8"/>` +
    `</linearGradient></defs>` +
    `<rect width="48" height="32" fill="url(#blur)"/>` +
    `<circle cx="38" cy="9" r="6" fill="#FEF3C7" opacity="0.7"/>` +
    `<path d="M0 27 14 15 28 27Z" fill="#0F766E" opacity="0.8"/>` +
    `</svg>`,
)}`;

const source = ref('');
let timer: ReturnType<typeof setTimeout> | undefined;

const reload = (): void => {
  source.value = '';
  if (timer) clearTimeout(timer);
  // Demo delay so the placeholder and loaded states are easy to observe.
  timer = setTimeout(() => {
    source.value = art;
    timer = undefined;
  }, 1600);
};

onMounted(reload);
onBeforeUnmount(() => {
  if (timer) clearTimeout(timer);
});
</script>

<template>
  <div class="demo-images">
    <div class="demo-toolbar">
      <UButton :loading="!source" @click="reload">Reload</UButton>
    </div>
    <section class="demo-item">
      <h3 class="demo-item__title">Placeholder image</h3>
      <UImage
        :src="source"
        alt="Valley at night"
        :width="240"
        :height="150"
        lazy
        :placeholder="blur"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Custom placeholder</h3>
      <UImage :src="source" alt="Valley at night" :width="240" :height="150" lazy>
        <template #placeholder>
          <span class="demo-placeholder">
            <span class="demo-skeleton" aria-hidden="true" />
            Loading…
          </span>
        </template>
      </UImage>
    </section>
  </div>
</template>

<style scoped>
.demo-images {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: var(--uilo-space-4);
}

.demo-toolbar {
  flex: 1 1 100%;
}

.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-placeholder {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-2);
}

.demo-skeleton {
  width: var(--uilo-size-32);
  height: var(--uilo-size-32);
  background: var(--uilo-color-action-subtle);
  border-radius: var(--uilo-radius-full);
  animation: demo-pulse 1.2s ease-in-out infinite;
}

@keyframes demo-pulse {
  0%,
  100% {
    opacity: 0.45;
    transform: scale(0.92);
  }

  50% {
    opacity: 1;
    transform: scale(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .demo-skeleton {
    animation: none;
  }
}
</style>
