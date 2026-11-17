import { createApp } from 'vue';

import BasicDemo from '../../examples/BasicDemo.vue';
import ErrorDemo from '../../examples/ErrorDemo.vue';
import PreviewDemo from '../../examples/PreviewDemo.vue';

createApp(BasicDemo).mount('#app');

for (const [id, component] of [
  ['preview', PreviewDemo],
  ['error', ErrorDemo],
] as const) {
  const container = document.createElement('div');
  container.id = id;
  document.body.appendChild(container);
  createApp(component).mount(container);
}
