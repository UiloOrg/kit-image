<script setup lang="ts">
import { ref } from 'vue';

import { UImage } from '@uilo/kit-image';

const cover = (from: string, to: string, accent: string, label: string): string =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="320" viewBox="0 0 480 320">` +
      `<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">` +
      `<stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/>` +
      `</linearGradient></defs>` +
      `<rect width="480" height="320" fill="url(#bg)"/>` +
      `<circle cx="372" cy="74" r="46" fill="${accent}" opacity="0.85"/>` +
      `<path d="M0 250 128 132 248 250Z" fill="#0F766E" opacity="0.9"/>` +
      `<path d="M148 250 286 108 432 250Z" fill="#083344" opacity="0.75"/>` +
      `<rect y="250" width="480" height="70" fill="#0B1120"/>` +
      `<text x="48" y="112" fill="#F8FAFC" font-family="system-ui,sans-serif" font-size="64" font-weight="700">${label}</text>` +
      `</svg>`,
  )}`;

const images = [
  { src: cover('#1D4ED8', '#22D3EE', '#FDE68A', '01'), alt: 'Sunrise valley' },
  { src: cover('#7C3AED', '#F472B6', '#FEF3C7', '02'), alt: 'Purple sunset' },
  { src: cover('#0F766E', '#84CC16', '#FDE68A', '03'), alt: 'Forest lake' },
];
const loaded = ref(0);
const previews = ref(0);
</script>

<template>
  <div class="demo-images">
    <UImage
      v-for="image in images"
      :key="image.alt"
      :src="image.src"
      :alt="image.alt"
      :width="148"
      :height="100"
      preview
      @load="loaded += 1"
      @preview="previews += 1"
    />
  </div>
  <p class="demo-count">Loaded {{ loaded }} · Preview {{ previews }}</p>
</template>

<style scoped>
.demo-images {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
}

.demo-count {
  margin: var(--uilo-space-3) 0 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
