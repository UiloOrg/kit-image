# UImage 图片

[English](https://github.com/UiloOrg/kit-image/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

带占位与失败回退的图片组件，支持填充方式、原生懒加载与点击预览事件（不内置查看器）。

- 分类：数据展示
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-image](https://github.com/UiloOrg/kit-image)
- 文档：[uilo.dev/zh-CN/components/image](https://uilo.dev/zh-CN/components/image)

## 安装

```bash
pnpm add @uilo/kit-image
```

## 使用

```ts
import { UImage } from '@uilo/kit-image';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { UImage } from '@uilo/kit-image';

const source =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='160'%3E%3Crect width='240' height='160' fill='%234F7CFF'/%3E%3Ccircle cx='120' cy='80' r='40' fill='%23ffffff' opacity='0.6'/%3E%3C/svg%3E";
</script>

<template>
  <div class="demo-images">
    <section class="demo-item">
      <h3 class="demo-item__title">基础图片</h3>
      <UImage :src="source" alt="蓝色封面" fit="cover" :width="200" :height="120" lazy />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">空值占位</h3>
      <UImage :src="source" alt="蓝色封面" fit="contain" :width="200" :height="120" />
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

### 错误状态

```vue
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
```

### 图片预览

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
      <h3 class="demo-item__title">可预览图片</h3>
      <UImage
        :src="source"
        alt="可预览封面"
        :width="200"
        :height="120"
        preview
        @preview="count += 1"
      />
      <p class="demo-count">预览事件：{{ count }}</p>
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

### 属性

| 属性           | 类型               | 默认值    | 说明                                           |
| -------------- | ------------------ | --------- | ---------------------------------------------- |
| `src`          | `string`           | `—`       | 图片地址。                                     |
| `alt?`         | `string`           | `—`       | 替代文本；为空时视为装饰图。                   |
| `fit?`         | `ImageFit`         | `'cover'` | 填充方式。                                     |
| `lazy?`        | `boolean`          | `false`   | 是否使用原生懒加载。                           |
| `placeholder?` | `string`           | `—`       | 占位图地址。                                   |
| `error?`       | `string`           | `—`       | 加载失败时展示的图片地址。                     |
| `preview?`     | `boolean`          | `false`   | 是否可点击预览；点击只发出事件，不内置查看器。 |
| `width?`       | `number \| string` | `—`       | 宽度。                                         |
| `height?`      | `number \| string` | `—`       | 高度。                                         |

### 事件

| 事件      | 参数             | 说明           |
| --------- | ---------------- | -------------- |
| `load`    | `[event: Event]` | 图片加载完成。 |
| `error`   | `[event: Event]` | 图片加载失败。 |
| `preview` | `[]`             | 请求预览。     |

### 插槽

| 插槽          | 参数 | 说明             |
| ------------- | ---- | ---------------- |
| `placeholder` | —    | 自定义占位内容。 |
| `error`       | —    | 自定义失败内容。 |

### 类型定义

#### `ImageFit`

图片填充方式。

```ts
'cover' | 'contain' | 'fill' | 'none';
```
