<script setup lang="ts">
import { UImage } from '@uilo/kit-image';

const source =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='160'%3E%3Crect width='240' height='160' fill='%234F7CFF'/%3E%3Ccircle cx='120' cy='80' r='40' fill='%23ffffff' opacity='0.6'/%3E%3C/svg%3E";
</script>

<template>
  <div class="demo-images">
    <UImage :src="source" alt="Blue cover" fit="cover" :width="200" :height="120" lazy />
    <UImage :src="source" alt="Blue cover" fit="contain" :width="200" :height="120" />
  </div>
</template>

<style scoped>
.demo-images {
  display: flex;
  gap: var(--uilo-space-3);
}
</style>
