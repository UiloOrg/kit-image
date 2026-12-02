import type {
  Props as UImageProps,
  Emits as UImageEmits,
  Slots as UImageSlots,
} from './UImage.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UImage?: UiloComponentDefault<UImageProps, UImageEmits, UImageSlots>;
  }
}
