<script setup lang="ts">
import { UImage } from '@uilo/kit-image';
</script>

<template>
  <div class="demo-images">
    <UImage src="/missing-image.png" alt="加载失败的封面" :width="200" :height="120" />
    <UImage src="/missing-image.png" alt="加载失败的封面" :width="200" :height="120">
      <template #error>图片不可用</template>
    </UImage>
  </div>
</template>

<style scoped>
.demo-images {
  display: flex;
  gap: var(--uilo-space-3);
}
</style>
