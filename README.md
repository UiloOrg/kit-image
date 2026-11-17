# UImage 图片

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

带占位与失败回退的图片组件，支持填充方式、原生懒加载与点击预览事件（不内置查看器）。

- 分类：数据展示
- 起始版本：0.1.0

## 安装

```bash
pnpm add @uilo/kit-image
```

按需引入样式：

```ts
import '@uilo/kit-image/style.css';
```

## 使用

```vue
<script setup lang="ts">
import { UImage } from '@uilo/kit-image';

const source =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='160'%3E%3Crect width='240' height='160' fill='%234F7CFF'/%3E%3Ccircle cx='120' cy='80' r='40' fill='%23ffffff' opacity='0.6'/%3E%3C/svg%3E";
</script>

<template>
  <div class="demo-images">
    <UImage :src="source" alt="蓝色封面" fit="cover" :width="200" :height="120" lazy />
    <UImage :src="source" alt="蓝色封面" fit="contain" :width="200" :height="120" />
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

### 属性

| 属性           | 类型       | 默认值    | 说明                                           |
| -------------- | ---------- | --------- | ---------------------------------------------- |
| `src`          | `string`   | `—`       | 图片地址。                                     |
| `alt?`         | `string`   | `—`       | 替代文本；为空时视为装饰图。                   |
| `fit?`         | `ImageFit` | `'cover'` | 填充方式。                                     |
| `lazy?`        | `boolean`  | `false`   | 是否使用原生懒加载。                           |
| `placeholder?` | `string`   | `—`       | 占位图地址。                                   |
| `error?`       | `string`   | `—`       | 加载失败时展示的图片地址。                     |
| `preview?`     | `boolean`  | `false`   | 是否可点击预览；点击只发出事件，不内置查看器。 |
| `width?`       | `number    | string`   | `—`                                            | 宽度。 |
| `height?`      | `number    | string`   | `—`                                            | 高度。 |

### 事件

| 事件      | 参数             | 说明           |
| --------- | ---------------- | -------------- |
| `load`    | `[event: Event]` | 图片加载完成。 |
| `error`   | `[event: Event]` | 图片加载失败。 |
| `preview` | `[]`             | 请求预览。     |

### 插槽

| 插槽          | 说明             |
| ------------- | ---------------- |
| `placeholder` | 自定义占位内容。 |
| `error`       | 自定义失败内容。 |

## 示例

- `BasicDemo.vue`：基础用法
- `ErrorDemo.vue`：ErrorDemo
- `PreviewDemo.vue`：PreviewDemo
