<script setup lang="ts">
import { ref } from 'vue';

import { UImage } from '@uilo/kit-image';

const fallback = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="160" viewBox="0 0 240 160">` +
    `<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">` +
    `<stop offset="0" stop-color="#FEE2E2"/><stop offset="1" stop-color="#FECACA"/>` +
    `</linearGradient></defs>` +
    `<rect width="240" height="160" fill="url(#bg)"/>` +
    `<rect x="12" y="12" width="216" height="136" rx="12" fill="none" stroke="#FCA5A5" stroke-width="2" stroke-dasharray="8 6"/>` +
    `<circle cx="204" cy="38" r="18" fill="#F87171"/>` +
    `<rect x="202" y="28" width="4" height="12" rx="2" fill="#FFF1F2"/>` +
    `<circle cx="204" cy="48" r="2.5" fill="#FFF1F2"/>` +
    `</svg>`,
)}`;

const errors = ref(0);
</script>

<template>
  <div class="demo-images">
    <section class="demo-item">
      <h3 class="demo-item__title">Default fallback</h3>
      <UImage
        src="/missing-image.png"
        alt="Broken cover"
        :width="200"
        :height="120"
        @error="errors += 1"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Fallback image</h3>
      <UImage
        src="/missing-image.png"
        alt="Broken cover"
        :width="200"
        :height="120"
        :error="fallback"
        @error="errors += 1"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Custom fallback</h3>
      <UImage
        src="/missing-image.png"
        alt="Broken cover"
        :width="200"
        :height="120"
        @error="errors += 1"
      >
        <template #error>
          <span class="demo-error">
            <span class="demo-error__icon" aria-hidden="true">!</span>
            Image unavailable
          </span>
        </template>
      </UImage>
    </section>
  </div>
  <p class="demo-count">Error events: {{ errors }}</p>
</template>

<style scoped>
.demo-images {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: var(--uilo-space-4);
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

.demo-error {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-1);
}

.demo-error__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--uilo-size-18);
  height: var(--uilo-size-18);
  color: var(--uilo-color-action-primary-fg);
  font-size: var(--uilo-font-size-12);
  font-weight: var(--uilo-font-weight-semibold);
  background: var(--uilo-color-state-danger);
  border-radius: var(--uilo-radius-full);
}

.demo-count {
  margin: var(--uilo-space-3) 0 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
