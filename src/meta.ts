/** 组件元信息，供文档生成器读取。 */
export const meta = {
  name: 'UImage',
  category: 'data',
  since: '0.1.0',
  i18n: {
    'zh-CN': {
      title: '图片',
      description:
        '带占位与失败回退的图片组件，支持填充方式、原生懒加载与点击预览事件（不内置查看器）。',
    },
    'en-US': {
      title: 'Image',
      description:
        'Image with placeholder and error fallback, fit modes, native lazy loading and a preview event (no built-in viewer).',
    },
  },
} as const;
