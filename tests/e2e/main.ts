import { createApp } from 'vue';

import BasicDemo from '../../examples/BasicDemo.vue';
import ErrorDemo from '../../examples/ErrorDemo.vue';
import FitDemo from '../../examples/FitDemo.vue';
import PlaceholderDemo from '../../examples/PlaceholderDemo.vue';
import PreviewDemo from '../../examples/PreviewDemo.vue';

import CoverageDemo from './CoverageDemo.vue';

createApp(BasicDemo).mount('#app');

for (const [id, component] of [
  ['fit', FitDemo],
  ['placeholder', PlaceholderDemo],
  ['preview', PreviewDemo],
  ['error', ErrorDemo],
] as const) {
  const container = document.createElement('div');
  container.id = id;
  document.body.appendChild(container);
  createApp(component).mount(container);
}

if (new URLSearchParams(window.location.search).has('coverage')) {
  const container = document.createElement('div');
  container.id = 'coverage';
  document.body.appendChild(container);
  createApp(CoverageDemo).mount(container);
}
