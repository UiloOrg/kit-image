# UImage Image

English | [简体中文](https://github.com/UiloOrg/kit-image/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Image with placeholder and error fallback, fit modes, native lazy loading and a preview event (no built-in viewer).

- Category：Data Display
- Since：0.1.0
- Repository：[UiloOrg/kit-image](https://github.com/UiloOrg/kit-image)
- Documentation：[uilo.dev/components/image](https://uilo.dev/components/image)

## Install

```bash
pnpm add @uilo/kit-image
```

## Usage

```ts
import { UImage } from '@uilo/kit-image';
```

## Examples

### Fit modes and lazy loading

```vue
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
```

### Placeholder and error fallback

```vue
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
```

### Image preview

```vue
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
```

## API

### Props

| Prop           | Type               | Default   | Description                                                      |
| -------------- | ------------------ | --------- | ---------------------------------------------------------------- |
| `src`          | `string`           | `—`       | Image source.                                                    |
| `alt?`         | `string`           | `—`       | Alternative text; empty means decorative.                        |
| `fit?`         | `ImageFit`         | `'cover'` | Fit mode.                                                        |
| `lazy?`        | `boolean`          | `false`   | Whether to use native lazy loading.                              |
| `placeholder?` | `string`           | `—`       | Placeholder image source.                                        |
| `error?`       | `string`           | `—`       | Fallback image source on error.                                  |
| `preview?`     | `boolean`          | `false`   | Whether the image is clickable for preview; only emits an event. |
| `width?`       | `number \| string` | `—`       | Width.                                                           |
| `height?`      | `number \| string` | `—`       | Height.                                                          |

### Events

| Event     | Payload          | Description                        |
| --------- | ---------------- | ---------------------------------- |
| `load`    | `[event: Event]` | Emitted when the image loads.      |
| `error`   | `[event: Event]` | Emitted when the image fails.      |
| `preview` | `[]`             | Emitted when preview is requested. |

### Slots

| Slot          | Payload | Description           |
| ------------- | ------- | --------------------- |
| `placeholder` | —       | Custom placeholder.   |
| `error`       | —       | Custom error content. |

### Type definitions

#### `ImageFit`

Image fit mode.

```ts
'cover' | 'contain' | 'fill' | 'none';
```
