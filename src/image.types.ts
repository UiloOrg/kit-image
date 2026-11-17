/** 图片填充方式。
 * @en Image fit mode. */
export type ImageFit = 'cover' | 'contain' | 'fill' | 'none';

/** 图片组件属性。
 * @en Image props. */
export interface Props {
  /** 图片地址。
   * @en Image source. */
  src: string;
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
