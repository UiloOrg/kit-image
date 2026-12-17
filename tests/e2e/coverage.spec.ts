import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('image：挂载前已加载与失败状态的 settle 分支', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?coverage=1');
  const scope = page.locator('#coverage-image');
  await expect(scope).toBeVisible();
  await scope.scrollIntoViewIfNeeded();
  await captureStep(page, testInfo, '01-entry', {
    selector: '#coverage-image',
    kind: 'focus',
  });

  await page.locator('#coverage-image-loaded-show').click();
  const loaded = page.locator('#coverage-image-loaded');
  await expect(loaded.locator('#coverage-image-loaded-log')).toHaveText('加载=1');
  await expect(loaded.locator('.u-image__img')).not.toHaveClass(/is-hidden/);
  await captureStep(page, testInfo, '02-loaded', {
    selector: '#coverage-image-loaded',
    kind: 'after',
  });

  await page.locator('#coverage-image-error-show').click();
  const error = page.locator('#coverage-image-error');
  await expect(error.locator('#coverage-image-error-log')).toHaveText('错误=1');
  await expect(error.locator('.u-image__error')).toHaveCount(1);
  await captureStep(page, testInfo, '03-error', {
    selector: '#coverage-image-error',
    kind: 'after',
  });

  await page.locator('#coverage-image-early-show').click();
  const early = page.locator('#coverage-image-early');
  await expect(early.locator('#coverage-image-early-log')).toHaveText('错误=1');
  await expect(early.locator('.u-image__error')).toHaveCount(1);
  await captureStep(page, testInfo, '04-early-error', {
    selector: '#coverage-image-early',
    kind: 'after',
  });

  expect(errors).toEqual([]);
});
