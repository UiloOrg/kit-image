<script setup lang="ts">
import { UImage } from '@uilo/kit-image';

const source =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='160'%3E%3Crect width='240' height='160' fill='%231F2937'/%3E%3Ctext x='120' y='86' fill='%23ffffff' font-size='20' text-anchor='middle'%3EKit%3C/text%3E%3C/svg%3E";
</script>

<template>
  <div class="demo-gallery">
    <UImage :src="source" alt="Kit cover" :width="180" :height="110" fit="cover" />
    <UImage :src="source" alt="Kit cover" :width="180" :height="110" fit="contain" />
    <UImage src="/missing.png" alt="Broken cover" :width="180" :height="110">
      <template #error>Unavailable</template>
    </UImage>
  </div>
</template>

<style scoped>
.demo-gallery {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
}
</style>
