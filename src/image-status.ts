export type ImageStatus = 'loading' | 'loaded' | 'error';

export const resolveImageStatus = (
  image: Pick<HTMLImageElement, 'complete' | 'naturalWidth'> | null | undefined,
): Exclude<ImageStatus, 'loading'> | undefined => {
  if (!image?.complete) return undefined;
  return image.naturalWidth > 0 ? 'loaded' : 'error';
};
