<script setup lang="ts">
import { ref } from 'vue';

import { UImage } from '@uilo/kit-image';

const validSrc =
  'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2280%22 height=%2260%22%3E%3Crect width=%2280%22 height=%2260%22 fill=%22%2322C55E%22/%3E%3C/svg%3E';
const showLoaded = ref(false);
const showError = ref(false);
const showEarly = ref(false);
const loadedCount = ref(0);
const errorCount = ref(0);
const earlyCount = ref(0);
const handled = new WeakSet<HTMLImageElement>();

type ProbeMode = 'loaded' | 'error' | 'early';

const prepareImage = (instance: unknown, mode: ProbeMode): void => {
  if (!instance) return;
  const root = (instance as { $el?: HTMLElement }).$el;
  const image = root?.querySelector<HTMLImageElement>('img.u-image__img');
  if (!image || handled.has(image)) return;
  handled.add(image);
  const defineStatus = (complete: boolean, naturalWidth: number): void => {
    Object.defineProperty(image, 'complete', { configurable: true, get: () => complete });
    Object.defineProperty(image, 'naturalWidth', { configurable: true, get: () => naturalWidth });
  };
  if (mode === 'early') {
    image.dispatchEvent(new Event('error'));
    defineStatus(true, 0);
    return;
  }
  if (mode === 'loaded') defineStatus(true, 1);
  else defineStatus(true, 0);
};

const refLoaded = (instance: unknown): void => prepareImage(instance, 'loaded');
const refError = (instance: unknown): void => prepareImage(instance, 'error');
const refEarly = (instance: unknown): void => prepareImage(instance, 'early');
</script>

<template>
  <section id="coverage-image">
    <section id="coverage-image-loaded">
      <button id="coverage-image-loaded-show" type="button" @click="showLoaded = true">
        挂载正常图片
      </button>
      <UImage
        v-if="showLoaded"
        :ref="refLoaded"
        :src="validSrc"
        alt="正常加载图片"
        :width="80"
        :height="60"
        @load="loadedCount += 1"
        @error="loadedCount += 10"
      />
      <p id="coverage-image-loaded-log">加载={{ loadedCount }}</p>
    </section>
    <section id="coverage-image-error">
      <button id="coverage-image-error-show" type="button" @click="showError = true">
        挂载失败图片
      </button>
      <UImage
        v-if="showError"
        :ref="refError"
        src="/missing-coverage-image.png"
        alt="加载失败图片"
        :width="80"
        :height="60"
        @load="errorCount += 100"
        @error="errorCount += 1"
      />
      <p id="coverage-image-error-log">错误={{ errorCount }}</p>
    </section>
    <section id="coverage-image-early">
      <button id="coverage-image-early-show" type="button" @click="showEarly = true">
        挂载预失败图片
      </button>
      <UImage
        v-if="showEarly"
        :ref="refEarly"
        src="/missing-coverage-image.png"
        alt="预失败图片"
        :width="80"
        :height="60"
        @load="earlyCount += 100"
        @error="earlyCount += 1"
      />
      <p id="coverage-image-early-log">错误={{ earlyCount }}</p>
    </section>
  </section>
</template>
