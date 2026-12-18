import { mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import { describe, expect, it } from 'vitest';

import { UImage } from '../src';
import { resolveImageStatus } from '../src/image-status';

const source =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10'%3E%3Crect width='10' height='10' fill='%234F7CFF'/%3E%3C/svg%3E";

describe('UImage', () => {
  it('渲染图片与替代文本', () => {
    const wrapper = mount(UImage, { props: { src: source, alt: '封面' } });
    const image = wrapper.find('img');
    expect(image.attributes('src')).toBe(source);
    expect(image.attributes('alt')).toBe('封面');
    expect(wrapper.find('.u-image').classes()).toContain('u-image--fit-cover');
  });

  it('按 fit 与尺寸渲染', () => {
    const wrapper = mount(UImage, {
      props: { src: source, fit: 'contain', width: 120, height: 80 },
    });
    expect(wrapper.find('.u-image').classes()).toContain('u-image--fit-contain');
    expect(wrapper.find('.u-image').attributes('style')).toContain(
      'width: calc(120 * var(--uilo-unit))',
    );
    expect(wrapper.find('.u-image').attributes('style')).toContain(
      'height: calc(80 * var(--uilo-unit))',
    );
  });

  it('懒加载写入 loading 属性', () => {
    const wrapper = mount(UImage, { props: { src: source, lazy: true } });
    expect(wrapper.find('img').attributes('loading')).toBe('lazy');
  });

  it('原生 loading 优先于 lazy，并透传图片属性', () => {
    const wrapper = mount(UImage, {
      props: {
        src: source,
        srcset: `${source} 1x`,
        sizes: '120px',
        lazy: true,
        loading: 'eager',
        decoding: 'async',
        fetchPriority: 'high',
        crossOrigin: 'anonymous',
        referrerPolicy: 'no-referrer',
        draggable: false,
      },
    });
    const img = wrapper.find('img');
    expect(img.attributes('loading')).toBe('eager');
    expect(img.attributes('srcset')).toBe(`${source} 1x`);
    expect(img.attributes('sizes')).toBe('120px');
    expect(img.attributes('decoding')).toBe('async');
    expect(img.attributes('fetchpriority')).toBe('high');
    expect(img.attributes('crossorigin')).toBe('anonymous');
    expect(img.attributes('referrerpolicy')).toBe('no-referrer');
    expect(img.attributes('draggable')).toBe('false');
  });

  it('支持 scale-down 填充', () => {
    const wrapper = mount(UImage, { props: { src: source, fit: 'scale-down' } });
    expect(wrapper.find('.u-image').classes()).toContain('u-image--fit-scale-down');
  });

  it('加载完成后移除占位并发出事件', async () => {
    const wrapper = mount(UImage, { props: { src: source } });
    expect(wrapper.find('.u-image__placeholder').exists()).toBe(true);
    await wrapper.find('img').trigger('load');
    expect(wrapper.find('.u-image__placeholder').exists()).toBe(false);
    expect(wrapper.emitted('load')).toHaveLength(1);
  });

  it('加载失败时展示回退并发出事件', async () => {
    const wrapper = mount(UImage, { props: { src: '/missing.png', alt: '失败封面' } });
    await wrapper.find('img').trigger('error');
    expect(wrapper.find('.u-image__error').text()).toBe('失败封面');
    expect(wrapper.find('img').classes()).toContain('is-hidden');
    expect(wrapper.emitted('error')).toHaveLength(1);
  });

  it('错误插槽优先于替代文本', async () => {
    const wrapper = mount(UImage, {
      props: { src: '/missing.png', alt: '失败封面' },
      slots: { error: () => '不可用' },
    });
    await wrapper.find('img').trigger('error');
    expect(wrapper.find('.u-image__error').text()).toBe('不可用');
  });

  it('可预览时点击发出 preview', async () => {
    const wrapper = mount(UImage, { props: { src: source, alt: '封面', preview: true } });
    const button = wrapper.find('.u-image__preview');
    expect(button.attributes('aria-label')).toBe('封面');
    await button.trigger('click');
    expect(wrapper.emitted('preview')).toHaveLength(1);
  });

  it('无替代文本时视为装饰图', () => {
    const wrapper = mount(UImage, { props: { src: source } });
    expect(wrapper.find('img').attributes('aria-hidden')).toBe('true');
  });

  it('解析已完成图片的最终状态', () => {
    expect(resolveImageStatus(null)).toBeUndefined();
    expect(resolveImageStatus({ complete: false, naturalWidth: 0 })).toBeUndefined();
    expect(resolveImageStatus({ complete: true, naturalWidth: 320 })).toBe('loaded');
    expect(resolveImageStatus({ complete: true, naturalWidth: 0 })).toBe('error');
  });

  it('无 src 时保持占位且不请求图片', () => {
    const wrapper = mount(UImage, { props: { src: '', alt: '' } });
    expect(wrapper.find('.u-image__placeholder').exists()).toBe(true);
    expect(wrapper.find('img').attributes('src')).toBeUndefined();
  });

  it('更改 src 后回到加载占位状态', async () => {
    const wrapper = mount(UImage, { props: { src: source, alt: '封面' } });
    await wrapper.find('img').trigger('load');
    expect(wrapper.find('.u-image__placeholder').exists()).toBe(false);
    await wrapper.setProps({ src: '/next.png' });
    await nextTick();
    expect(wrapper.find('.u-image__placeholder').exists()).toBe(true);
    expect(wrapper.find('img').classes()).toContain('is-hidden');
    wrapper.unmount();
  });

  it('挂载时图片已失败则直接进入错误态', async () => {
    const completeDescriptor = Object.getOwnPropertyDescriptor(
      HTMLImageElement.prototype,
      'complete',
    );
    const widthDescriptor = Object.getOwnPropertyDescriptor(
      HTMLImageElement.prototype,
      'naturalWidth',
    );
    Object.defineProperty(HTMLImageElement.prototype, 'complete', {
      configurable: true,
      get: () => true,
    });
    Object.defineProperty(HTMLImageElement.prototype, 'naturalWidth', {
      configurable: true,
      get: () => 0,
    });
    try {
      const wrapper = mount(UImage, { props: { src: '/cached-missing.png', alt: '失败' } });
      await nextTick();
      expect(wrapper.find('.u-image__error').exists()).toBe(true);
      expect(wrapper.emitted('error')).toHaveLength(1);
      expect(wrapper.emitted('error')?.[0]?.[0]).toBeInstanceOf(Event);
      wrapper.unmount();
    } finally {
      if (completeDescriptor) {
        Object.defineProperty(HTMLImageElement.prototype, 'complete', completeDescriptor);
      } else {
        Reflect.deleteProperty(HTMLImageElement.prototype, 'complete');
      }
      if (widthDescriptor) {
        Object.defineProperty(HTMLImageElement.prototype, 'naturalWidth', widthDescriptor);
      } else {
        Reflect.deleteProperty(HTMLImageElement.prototype, 'naturalWidth');
      }
    }
  });
});
