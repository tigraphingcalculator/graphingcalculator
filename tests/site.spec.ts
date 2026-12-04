import { expect, test } from '@playwright/test';

test('homepage renders the original heading, canonical, calculator, and embed code', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/TI 84 Calculator Online/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://tigraphingcalculator.com/');
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.+/);
  await expect(page.getByRole('textbox', { name: /copy ti 84/i })).toHaveValue(/\/ti-84-calc\//);
  const calculator = page.frameLocator('iframe[title="TI-84 Calculator"]');
  await expect(calculator.locator('#calculatorDiv svg').first()).toBeVisible({ timeout: 20_000 });
  const viewport = await page.evaluate(() => ({ width: innerWidth, content: document.documentElement.scrollWidth }));
  expect(viewport.content).toBeLessThanOrEqual(viewport.width);
});

test('existing embed and scientific calculator routes load their own instances', async ({ page }) => {
  for (const [url, mount, title] of [
    ['/ti-84-calc/', 'TI84', 'TI-84 Calculator'],
    ['/ti-30-calculator/', 'TI30', 'TI-30 Scientific Calculator'],
  ]) {
    const response = await page.goto(url);
    expect(response?.ok()).toBeTruthy();
    const frame = page.frameLocator(`iframe[title="${title}"]`);
    await expect(frame.locator(`[data-calculator="${mount}"] svg`).first()).toBeVisible({ timeout: 20_000 });
  }
});

test('graphing page contains its calculator and canonical route', async ({ page }) => {
  await page.goto('/graphing-calculator/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Graphing Calculator');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://tigraphingcalculator.com/graphing-calculator/');
  const frame = page.frameLocator('iframe[title="Graphing Calculator"]');
  if (process.env.PLAYWRIGHT_BASE_URL) {
    await expect(frame.locator('.dcg-calculator-api-container')).toBeVisible({ timeout: 20_000 });
  } else {
    await expect(frame.locator('body')).toBeVisible();
  }
});

test('blog and TI-84 guide link to the original articles', async ({ page }) => {
  await page.goto('/blog/');
  await expect(page.locator('main')).toContainText('Linear Regression');
  await page.goto('/ti-84-guide/');
  await expect(page.locator('main a[href="/how-to-graph-on-a-ti-84-plus/"]')).toBeVisible();
});

test('deployed pages apply the intended framing headers', async ({ request }) => {
  test.skip(!process.env.PLAYWRIGHT_BASE_URL, 'Cloudflare applies deployment headers');
  const [home, embed, frame] = await Promise.all([
    request.get('/'), request.get('/ti-84-calc/'), request.get('/tools/frame/ti84/'),
  ]);
  expect(home.headers()['x-frame-options']).toMatch(/sameorigin/i);
  expect(home.headers()['x-content-type-options']).toBe('nosniff');
  expect(embed.headers()['x-frame-options']).toBeUndefined();
  expect(frame.headers()['x-frame-options']).toBeUndefined();
});
