<script setup lang="ts">
import { ref } from 'vue';

import { UImage } from '@uilo/kit-image';

const source =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='160'%3E%3Crect width='240' height='160' fill='%2322C55E'/%3E%3C/svg%3E";
const count = ref(0);
</script>

<template>
  <div class="demo-images">
    <section class="demo-item">
      <h3 class="demo-item__title">Previewable image</h3>
      <UImage
        :src="source"
        alt="Previewable cover"
        :width="200"
        :height="120"
        preview
        @preview="count += 1"
      />
      <p class="demo-count">Preview events: {{ count }}</p>
    </section>
  </div>
</template>

<style scoped>
.demo-images {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
  align-items: flex-start;
}

.demo-count {
  margin: 0;
  font-size: var(--uilo-font-size-12);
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
