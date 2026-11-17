import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('image：示例渲染、预览与失败回退', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');

  const images = page.locator('#app .u-image__img');
  await expect(images).toHaveCount(2);
  await captureStep(page, testInfo, '01-entry');

  const preview = page.locator('#preview .u-image__preview');
  await expect(preview).toBeVisible();
  await preview.click();
  await expect(page.locator('#preview .demo-count')).toContainText('1');
  await captureStep(page, testInfo, '02-preview');

  await expect(page.locator('#error .u-image__error').first()).toBeVisible();
  await captureStep(page, testInfo, '03-result');
  expect(errors).toEqual([]);
});
