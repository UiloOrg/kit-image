<script lang="ts">
/** 图片填充方式。
 * @en Image fit mode. */
export type ImageFit = 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';

/** 原生 referrerpolicy 取值。
 * @en Native referrerpolicy values. */
export type ImageReferrerPolicy =
  | 'no-referrer'
  | 'no-referrer-when-downgrade'
  | 'origin'
  | 'origin-when-cross-origin'
  | 'same-origin'
  | 'strict-origin'
  | 'strict-origin-when-cross-origin'
  | 'unsafe-url'
  | '';

/** 图片组件属性。
 * @en Image props. */
export interface Props {
  /** 图片地址。
   * @en Image source. */
  src: string;
  /** 响应式图片候选集。
   * @en Responsive image candidate set. */
  srcset?: string;
  /** 响应式图片尺寸提示。
   * @en Responsive image sizes hint. */
  sizes?: string;
  /** 原生 loading；优先于 lazy。
   * @en Native loading; takes precedence over lazy. */
  loading?: 'eager' | 'lazy';
  /** 原生 decoding。
   * @en Native decoding. */
  decoding?: 'async' | 'sync' | 'auto';
  /** 原生 fetchpriority。
   * @en Native fetchpriority. */
  fetchPriority?: 'high' | 'low' | 'auto';
  /** 图片跨域策略。
   * @en Image cross-origin setting. */
  crossOrigin?: 'anonymous' | 'use-credentials' | '';
  /** 原生 referrerpolicy。
   * @en Native referrerpolicy. */
  referrerPolicy?: ImageReferrerPolicy;
  /** 是否允许拖拽图片。
   * @default true
   * @en Whether the image can be dragged. */
  draggable?: boolean;
  /** 替代文本；为空时视为装饰图。
   * @en Alternative text; empty means decorative. */
  alt?: string;
  /**
   * 填充方式。
   * @default 'cover'
   * @en Fit mode.
   */
  fit?: ImageFit;
  /**
   * 是否使用原生懒加载。
   * @default false
   * @en Whether to use native lazy loading.
   */
  lazy?: boolean;
  /** 占位图地址。
   * @en Placeholder image source. */
  placeholder?: string;
  /** 加载失败时展示的图片地址。
   * @en Fallback image source on error. */
  error?: string;
  /**
   * 是否可点击预览；点击只发出事件，不内置查看器。
   * @default false
   * @en Whether the image is clickable for preview; only emits an event.
   */
  preview?: boolean;
  /** 宽度。
   * @en Width. */
  width?: number | string;
  /** 高度。
   * @en Height. */
  height?: number | string;
}

/** 图片组件事件。
 * @en Image events. */
export interface Emits {
  /** 图片加载完成。
   * @en Emitted when the image loads. */
  load: [event: Event];
  /** 图片加载失败。
   * @en Emitted when the image fails. */
  error: [event: Event];
  /** 请求预览。
   * @en Emitted when preview is requested. */
  preview: [];
}

/** 图片组件插槽。
 * @en Image slots. */
export interface Slots {
  /** 自定义占位内容。
   * @en Custom placeholder. */
  placeholder?: () => unknown;
  /** 自定义失败内容。
   * @en Custom error content. */
  error?: () => unknown;
}
</script>

<script setup lang="ts">
import { useUiloConfig, useComponentProps } from '@uilo/kit-config';
import { computed, onMounted, ref, watch } from 'vue';

import { resolveImageStatus } from './image-status';

const rawProps = withDefaults(defineProps<Props>(), {
  fit: 'cover',
  lazy: false,
  preview: false,
  draggable: true,
});
const emit = defineEmits<Emits>();
const props = useComponentProps('UImage', rawProps);
defineSlots<Slots>();

const config = useUiloConfig();
const labels = computed(() => config.value.locale.image);
const status = ref<'loading' | 'loaded' | 'error'>('loading');
const imageElement = ref<HTMLImageElement | null>(null);

watch(
  () => props.src,
  () => {
    status.value = 'loading';
  },
);

const style = computed(() => ({
  width: typeof props.width === 'number' ? `calc(${props.width} * var(--uilo-unit))` : props.width,
  height:
    typeof props.height === 'number' ? `calc(${props.height} * var(--uilo-unit))` : props.height,
}));

const settle = (next: 'loaded' | 'error'): void => {
  if (status.value === next) return;
  status.value = next;
  if (next === 'loaded') emit('load', new Event('load'));
  else emit('error', new Event('error'));
};

onMounted(() => {
  if (!props.src) return;
  const initial = resolveImageStatus(imageElement.value);
  if (initial) settle(initial);
});

const onLoad = (event: Event): void => {
  if (status.value !== 'loaded') emit('load', event);
  status.value = 'loaded';
};

const onError = (event: Event): void => {
  if (status.value !== 'error') emit('error', event);
  status.value = 'error';
};
</script>

<template>
  <div class="u-image" :class="`u-image--fit-${fit}`" :style="style">
    <img
      ref="imageElement"
      class="u-image__img"
      :class="{ 'is-hidden': status !== 'loaded' }"
      :src="src || undefined"
      :srcset="srcset || undefined"
      :sizes="sizes || undefined"
      :alt="alt"
      :loading="loading ?? (lazy ? 'lazy' : undefined)"
      :decoding="decoding"
      :fetchpriority="fetchPriority"
      :crossorigin="crossOrigin"
      :referrerpolicy="referrerPolicy"
      :draggable="draggable"
      :aria-hidden="alt ? undefined : 'true'"
      @load="onLoad"
      @error="onError"
    />
    <div
      v-if="status === 'loading'"
      class="u-image__placeholder"
      :style="placeholder ? { backgroundImage: `url('${placeholder}')` } : undefined"
    >
      <slot name="placeholder" />
    </div>
    <div
      v-if="status === 'error'"
      class="u-image__error"
      :style="error ? { backgroundImage: `url('${error}')` } : undefined"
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

.u-image--fit-scale-down .u-image__img {
  object-fit: scale-down;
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
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-action-primary);
  outline-offset: calc(-1 * var(--uilo-focus-ring-offset));
}
</style>
