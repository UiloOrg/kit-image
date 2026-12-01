<script setup lang="ts">
import { UImage } from '@uilo/kit-image';

const art = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="160" viewBox="0 0 320 160">` +
    `<defs>` +
    `<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">` +
    `<stop offset="0" stop-color="#1D4ED8"/><stop offset="1" stop-color="#0EA5E9"/>` +
    `</linearGradient>` +
    `</defs>` +
    `<rect width="320" height="160" fill="url(#bg)"/>` +
    `<rect x="10" y="10" width="300" height="140" fill="none" stroke="#F8FAFC" stroke-width="6" opacity="0.75"/>` +
    `<circle cx="28" cy="28" r="14" fill="#FDE68A"/>` +
    `<circle cx="292" cy="132" r="18" fill="#F472B6"/>` +
    `<path d="M0 160 84 64 168 160Z" fill="#0F766E"/>` +
    `<path d="M176 160 244 84 320 160Z" fill="#134E4A"/>` +
    `</svg>`,
)}`;
</script>

<template>
  <div class="demo-grid">
    <section class="demo-item">
      <h3 class="demo-item__title">cover crops to fill</h3>
      <UImage :src="art" alt="Blue framed valley" fit="cover" :width="148" :height="96" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">contain shows the whole image</h3>
      <UImage :src="art" alt="Blue framed valley" fit="contain" :width="148" :height="96" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">fill stretches the image</h3>
      <UImage :src="art" alt="Blue framed valley" fit="fill" :width="148" :height="96" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">none keeps the original size</h3>
      <UImage :src="art" alt="Blue framed valley" fit="none" :width="148" :height="96" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">scale-down shrinks only when needed</h3>
      <UImage :src="art" alt="Blue framed valley" fit="scale-down" :width="148" :height="96" />
    </section>
  </div>
</template>

<style scoped>
.demo-grid {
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
</style>
