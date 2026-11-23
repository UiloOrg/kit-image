<script setup lang="ts">
import { UImage } from '@uilo/kit-image';

const source =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='160'%3E%3Crect width='240' height='160' fill='%234F7CFF'/%3E%3Ccircle cx='120' cy='80' r='40' fill='%23ffffff' opacity='0.6'/%3E%3C/svg%3E";
</script>

<template>
  <div class="demo-images">
    <section class="demo-item">
      <h3 class="demo-item__title">Basic image</h3>
      <UImage :src="source" alt="Blue cover" fit="cover" :width="200" :height="120" lazy />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Empty fallback</h3>
      <UImage :src="source" alt="Blue cover" fit="contain" :width="200" :height="120" />
    </section>
  </div>
</template>

<style scoped>
.demo-images {
  display: flex;
  gap: var(--uilo-space-3);
}

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 100%;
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
