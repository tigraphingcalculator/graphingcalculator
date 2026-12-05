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

test('calculator fits the viewport without a nested scrollbar and zooms in place', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 620 });
  await page.goto('/');
  const iframe = page.locator('iframe[title="TI-84 Calculator"]');
  const frame = iframe.contentFrame();
  const mount = frame.locator('#main_div');
  const controls = page.getByRole('group', { name: 'Calculator zoom' });
  await expect(controls).toBeVisible();

  const measure = () => mount.evaluate((element) => {
    const rect = element.getBoundingClientRect();
    return {
      height: rect.height,
      unusedWidth: rect.width - (element.querySelector('#calculatorDiv')?.getBoundingClientRect().width ?? 0),
      fits: rect.top >= 0 && rect.left >= 0 && rect.bottom <= innerHeight && rect.right <= innerWidth,
      bottomGap: innerHeight - rect.bottom,
      overflow: getComputedStyle(document.documentElement).overflowY,
    };
  });

  await expect.poll(async () => (await measure()).fits).toBe(true);
  const fitted = await measure();
  expect(fitted.bottomGap).toBeLessThanOrEqual(16);
  expect(fitted.unusedWidth).toBeLessThanOrEqual(1);
  expect(fitted.overflow).toBe('hidden');
  await controls.getByRole('button', { name: 'Zoom out' }).click();
  await expect.poll(async () => (await measure()).height).toBeLessThan(fitted.height);
  await controls.getByRole('button', { name: 'Zoom in' }).click();
  await expect.poll(async () => (await measure()).height).toBeCloseTo(fitted.height, 0);
  await controls.getByRole('button', { name: 'Zoom out' }).click();
  await controls.getByRole('button', { name: 'Fit calculator to screen' }).click();
  await expect.poll(async () => (await measure()).height).toBeCloseTo(fitted.height, 0);
  await page.setViewportSize({ width: 360, height: 310 });
  await expect.poll(async () => (await measure()).height).toBeLessThan(fitted.height);
  const resized = await measure();
  expect(resized.fits).toBe(true);
  expect(resized.bottomGap).toBeLessThanOrEqual(16);
});

test('graphing page contains its calculator and canonical route', async ({ page }) => {
  await page.goto('/graphing-calculator/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Graphing Calculator');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://tigraphingcalculator.com/graphing-calculator/');
  const frame = page.frameLocator('iframe[title="Graphing Calculator"]');
  const equation = page.getByRole('textbox', { name: 'Equation' });
  if (await equation.count()) {
    await expect(page.locator('[data-curve]')).toHaveAttribute('d', /M.+L/);
    await expect(page.locator('[data-axis-values] text').first()).toHaveText('-8');
    await expect(page.locator('graph-plot [role=status]')).toHaveText(/Window: x and y from -10 to 10/);
    const comparison = page.locator('.comparison-table table').first();
    await expect(comparison.locator('thead th')).toHaveCount(3);
    await expect(comparison.locator('thead th').first()).toHaveText('Feature');
    await equation.fill('sin(x)');
    await page.getByRole('button', { name: 'Plot' }).click();
    await expect(page.locator('graph-plot [role=status]')).toContainText('Window');
    await equation.fill('x@2');
    await page.getByRole('button', { name: 'Plot' }).click();
    await expect(page.locator('graph-plot [role=status]')).toContainText('supported math operators');
  } else await expect(frame.locator('.dcg-calculator-api-container')).toBeVisible({ timeout: 20_000 });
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
