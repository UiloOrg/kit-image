<script setup lang="ts">
import { UImage } from '@uilo/kit-image';

const scene = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="320" viewBox="0 0 480 320">` +
    `<defs>` +
    `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">` +
    `<stop offset="0" stop-color="#1E3A8A"/><stop offset="0.58" stop-color="#60A5FA"/><stop offset="1" stop-color="#FDE68A"/>` +
    `</linearGradient>` +
    `</defs>` +
    `<rect width="480" height="320" fill="url(#sky)"/>` +
    `<circle cx="368" cy="88" r="44" fill="#FFF7ED" opacity="0.92"/>` +
    `<path d="M0 238 112 122 214 238Z" fill="#0F766E"/>` +
    `<path d="M136 238 274 96 418 238Z" fill="#115E59"/>` +
    `<rect y="238" width="480" height="82" fill="#134E4A"/>` +
    `<ellipse cx="108" cy="284" rx="94" ry="12" fill="#5EEAD4" opacity="0.32"/>` +
    `<ellipse cx="356" cy="298" rx="124" ry="10" fill="#5EEAD4" opacity="0.2"/>` +
    `</svg>`,
)}`;

const aurora = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="400" viewBox="0 0 320 400">` +
    `<defs>` +
    `<linearGradient id="night" x1="0" y1="0" x2="0" y2="1">` +
    `<stop offset="0" stop-color="#0B1120"/><stop offset="0.6" stop-color="#1E3A8A"/><stop offset="1" stop-color="#A5B4FC"/>` +
    `</linearGradient>` +
    `<linearGradient id="aurora" x1="0" y1="0" x2="1" y2="1">` +
    `<stop offset="0" stop-color="#5EEAD4" stop-opacity="0.85"/><stop offset="1" stop-color="#C084FC" stop-opacity="0"/>` +
    `</linearGradient>` +
    `</defs>` +
    `<rect width="320" height="400" fill="url(#night)"/>` +
    `<path d="M-40 168c84-66 150 26 220-22s150-18 190 16v64c-74-28-124-50-196-8s-148 12-214-10Z" fill="url(#aurora)"/>` +
    `<circle cx="58" cy="64" r="3" fill="#F8FAFC" opacity="0.9"/>` +
    `<circle cx="246" cy="46" r="2" fill="#F8FAFC" opacity="0.7"/>` +
    `<circle cx="198" cy="112" r="2" fill="#F8FAFC" opacity="0.6"/>` +
    `<path d="M0 330 96 244 178 330Z" fill="#0F766E"/>` +
    `<path d="M138 330 250 218 338 330Z" fill="#134E4A"/>` +
    `<rect y="330" width="320" height="70" fill="#0F172A"/>` +
    `</svg>`,
)}`;

const blur = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="84" viewBox="0 0 64 84">` +
    `<defs><linearGradient id="blur" x1="0" y1="0" x2="0" y2="1">` +
    `<stop offset="0" stop-color="#1E3A8A"/><stop offset="1" stop-color="#A5B4FC"/>` +
    `</linearGradient></defs>` +
    `<rect width="64" height="84" fill="url(#blur)"/>` +
    `<circle cx="48" cy="24" r="14" fill="#FEF3C7" opacity="0.8"/>` +
    `<path d="M0 70 24 44 46 70Z" fill="#0F766E" opacity="0.8"/>` +
    `</svg>`,
)}`;
</script>

<template>
  <div class="demo-images">
    <section class="demo-item">
      <h3 class="demo-item__title">Basic image</h3>
      <UImage
        :src="scene"
        alt="Valley at sunset"
        fit="cover"
        :width="240"
        :height="150"
        decoding="async"
        fetch-priority="high"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Native lazy loading</h3>
      <UImage
        :src="aurora"
        alt="Snowy mountains under the aurora"
        fit="cover"
        :width="120"
        :height="150"
        lazy
        :placeholder="blur"
      />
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
