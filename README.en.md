# UImage Image

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Image with placeholder and error fallback, fit modes, native lazy loading and a preview event (no built-in viewer).

- Category：Data Display
- Since：0.1.0

## Install

```bash
pnpm add @uilo/kit-image
```

Import styles：

```ts
import '@uilo/kit-image/style.css';
```

## Usage

```vue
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
```

## API

### Props

| Prop           | Type       | Default   | Description                                                      |
| -------------- | ---------- | --------- | ---------------------------------------------------------------- |
| `src`          | `string`   | `—`       | Image source.                                                    |
| `alt?`         | `string`   | `—`       | Alternative text; empty means decorative.                        |
| `fit?`         | `ImageFit` | `'cover'` | Fit mode.                                                        |
| `lazy?`        | `boolean`  | `false`   | Whether to use native lazy loading.                              |
| `placeholder?` | `string`   | `—`       | Placeholder image source.                                        |
| `error?`       | `string`   | `—`       | Fallback image source on error.                                  |
| `preview?`     | `boolean`  | `false`   | Whether the image is clickable for preview; only emits an event. |
| `width?`       | `number    | string`   | `—`                                                              | Width.  |
| `height?`      | `number    | string`   | `—`                                                              | Height. |

### Events

| Event     | Payload          | Description                        |
| --------- | ---------------- | ---------------------------------- |
| `load`    | `[event: Event]` | Emitted when the image loads.      |
| `error`   | `[event: Event]` | Emitted when the image fails.      |
| `preview` | `[]`             | Emitted when preview is requested. |

### Slots

| Slot          | Description           |
| ------------- | --------------------- |
| `placeholder` | Custom placeholder.   |
| `error`       | Custom error content. |

## Examples

- `BasicDemo.en-US.vue`: Fit modes and lazy loading
- `ErrorDemo.en-US.vue`: Placeholder and error fallback
- `PreviewDemo.en-US.vue`: Preview event
