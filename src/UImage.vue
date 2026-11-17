<script setup lang="ts">
import { useUiloConfig } from '@uilo/kit-config';
import { computed, ref, watch } from 'vue';

import type { Emits, Props, Slots } from './image.types';

const props = withDefaults(defineProps<Props>(), {
  fit: 'cover',
  lazy: false,
  preview: false,
});
const emit = defineEmits<Emits>();
defineSlots<Slots>();

const config = useUiloConfig();
const labels = computed(() => config.value.locale.image);
const status = ref<'loading' | 'loaded' | 'error'>('loading');

watch(
  () => props.src,
  () => {
    status.value = 'loading';
  },
);

const style = computed(() => ({
  width: typeof props.width === 'number' ? `${props.width}px` : props.width,
  height: typeof props.height === 'number' ? `${props.height}px` : props.height,
}));

const onLoad = (event: Event): void => {
  status.value = 'loaded';
  emit('load', event);
};

const onError = (event: Event): void => {
  status.value = 'error';
  emit('error', event);
};
</script>

<template>
  <div class="u-image" :class="`u-image--fit-${fit}`" :style="style">
    <img
      class="u-image__img"
      :class="{ 'is-hidden': status === 'error' }"
      :src="src"
      :alt="alt"
      :loading="lazy ? 'lazy' : undefined"
      :aria-hidden="alt ? undefined : 'true'"
      @load="onLoad"
      @error="onError"
    />
    <div
      v-if="status === 'loading'"
      class="u-image__placeholder"
      :style="placeholder ? { backgroundImage: `url(${placeholder})` } : undefined"
    >
      <slot name="placeholder" />
    </div>
    <div
      v-if="status === 'error'"
      class="u-image__error"
      :style="error ? { backgroundImage: `url(${error})` } : undefined"
    >
      <slot name="error">{{ alt }}</slot>
    </div>
    <button
      v-if="preview"
      type="button"
      class="u-image__preview"
      :aria-label="alt || labels.preview"
      @click="emit('preview')"
    />
  </div>
</template>

<style scoped>
.u-image {
  position: relative;
  display: block;
  overflow: hidden;
  background: var(--uilo-color-bg-subtle);
  border-radius: var(--uilo-radius-md);
}

.u-image__img {
  display: block;
  width: 100%;
  height: 100%;
}

.u-image--fit-cover .u-image__img {
  object-fit: cover;
}

.u-image--fit-contain .u-image__img {
  object-fit: contain;
}

.u-image--fit-fill .u-image__img {
  object-fit: fill;
}

.u-image--fit-none .u-image__img {
  object-fit: none;
}

.u-image__img.is-hidden {
  visibility: hidden;
}

.u-image__placeholder,
.u-image__error {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--uilo-color-text-muted);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-12);
  background-position: center;
  background-size: cover;
}

.u-image__error {
  background-color: var(--uilo-color-bg-subtle);
}

.u-image__preview {
  position: absolute;
  inset: 0;
  padding: 0;
  cursor: zoom-in;
  background: transparent;
  border: 0;
}

.u-image__preview:focus-visible {
  outline: 2px solid var(--uilo-color-action-primary);
  outline-offset: -2px;
}
</style>
