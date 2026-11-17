<script setup lang="ts">
import { UImage } from '@uilo/kit-image';
</script>

<template>
  <div class="demo-images">
    <UImage src="/missing-image.png" alt="Broken cover" :width="200" :height="120" />
    <UImage src="/missing-image.png" alt="Broken cover" :width="200" :height="120">
      <template #error>Image unavailable</template>
    </UImage>
  </div>
</template>

<style scoped>
.demo-images {
  display: flex;
  gap: var(--uilo-space-3);
}
</style>
