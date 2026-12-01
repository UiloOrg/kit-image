import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('image：示例渲染、填充方式、占位、预览与失败回退', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');

  const basic = page.locator('#app .u-image__img');
  await expect(basic).toHaveCount(2);
  await expect(basic.first()).toHaveAttribute('decoding', 'async');
  await expect(basic.first()).toHaveAttribute('fetchpriority', 'high');
  await captureStep(page, testInfo, '01-entry');

  const fit = page.locator('#fit .u-image');
  await expect(fit).toHaveCount(5);
  await expect(fit.nth(0)).toHaveClass(/u-image--fit-cover/);
  await expect(fit.nth(1)).toHaveClass(/u-image--fit-contain/);
  await expect(fit.nth(2)).toHaveClass(/u-image--fit-fill/);
  await expect(fit.nth(3)).toHaveClass(/u-image--fit-none/);
  await expect(fit.nth(4)).toHaveClass(/u-image--fit-scale-down/);
  await captureStep(page, testInfo, '02-fit');

  const placeholder = page.locator('#placeholder .u-image__placeholder');
  const reload = page.locator('#placeholder button');
  await expect(page.locator('#placeholder .u-image__img')).toHaveCount(2);
  await expect(reload).toBeEnabled({ timeout: 5000 });
  await reload.click();
  await expect(placeholder).toHaveCount(2);
  await captureStep(page, testInfo, '03-placeholder');
  await expect(placeholder).toHaveCount(0, { timeout: 5000 });
  await captureStep(page, testInfo, '04-loaded');

  await expect(page.locator('#preview .demo-count')).toContainText('加载 3 次');
  const preview = page.locator('#preview .u-image__preview').first();
  await expect(preview).toBeVisible();
  await preview.click();
  await expect(page.locator('#preview .demo-count')).toContainText('预览 1 次');
  await captureStep(page, testInfo, '05-preview');

  await expect(page.locator('#error .u-image__error')).toHaveCount(3);
  await expect(page.locator('#error .u-image__error').nth(1)).toHaveAttribute(
    'style',
    /background-image/,
  );
  await expect(page.locator('#error .demo-count')).toContainText('3');
  await captureStep(page, testInfo, '06-error');
  expect(errors).toEqual([]);
});
