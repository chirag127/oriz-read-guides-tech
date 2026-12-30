import AxeBuilder from '@axe-core/playwright';
import { expect, type Page, test } from '@playwright/test';

const AXE_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

const ROUTES = [
  '/blog/tech/',
  '/blog/tech/computers-and-home-tech/',
  '/blog/tech/computers-and-home-tech/routers-and-broadband/',
  '/blog/tech/home-wifi-router-broadband-india-guide/',
  '/blog/tech/online-fraud-scams-india-guide/',
  '/blog/tech/consensus-and-replication/',
  '/blog/tech/glossary/',
] as const;

function trackErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (err) => errors.push(err.message));
  return errors;
}

async function expectNoSeriousViolations(page: Page): Promise<void> {
  const results = await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze();
  const severe = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
  expect(
    severe.map((v) => `${v.impact} ${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`),
  ).toEqual([]);
}

for (const route of ROUTES) {
  test(`smoke: ${route} returns 200, has canonical and passes axe`, async ({ page }) => {
    const errors = trackErrors(page);
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://oriz.in${route}`);
    await expectNoSeriousViolations(page);
    expect(errors).toEqual([]);
  });
}

test('pillar post renders TL;DR, TOC, NotAdvice, chart, mermaid, table and JSON-LD', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const errors = trackErrors(page);
  await page.goto('/blog/tech/online-fraud-scams-india-guide/');
  await expect(page.getByRole('heading', { name: 'TL;DR' })).toBeVisible();
  await expect(page.getByRole('complementary', { name: 'On this page' })).toBeVisible();
  await expect(page.locator('[data-callout="warning"]').first()).toBeVisible();
  await expect(page.locator('[data-chart="bar"]')).toHaveCount(1);
  await expect(page.locator('[data-mermaid="true"]').first()).toBeVisible();
  await expect(page.locator('.post-body section.table-wrap table').first()).toBeVisible();
  await expect(page.locator('button[popovertarget]').first()).toBeVisible();

  const types = await page.locator('script[type="application/ld+json"]').evaluateAll((nodes) =>
    nodes.flatMap((n) => {
      const parsed = JSON.parse(n.textContent ?? '{}');
      return Array.isArray(parsed['@graph'])
        ? parsed['@graph'].map((g: { '@type'?: string }) => g['@type'])
        : [parsed['@type']];
    }),
  );
  expect(types).toEqual(expect.arrayContaining(['Article', 'BreadcrumbList', 'FAQPage']));
  expect(errors).toEqual([]);
});

test('sidebar collapses to 56 px rail, peeks at 256 px without moving main, and header gear links to /settings/', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  const errors = trackErrors(page);
  await page.goto('/blog/tech/');

  const settingsLink = page.locator('header a[href$="/settings/"]');
  await expect(settingsLink).toHaveCount(1);

  const sidebar = page.locator('aside[data-slot="site-sidebar"]');
  const panel = page.locator('[data-slot="site-sidebar-panel"]');
  const main = page.locator('#main-content');

  await page.getByRole('button', { name: 'Collapse sidebar' }).click();
  await expect(sidebar).toHaveAttribute('data-state', 'collapsed');
  // The width animates for 200 ms; wait for it to settle.
  await expect.poll(async () => Math.round((await sidebar.boundingBox())?.width ?? 0)).toBe(56);

  // Move pointer away first, then hover into rail to trigger peek.
  await page.mouse.move(600, 400);
  await expect(sidebar).not.toHaveAttribute('data-peek', 'true');
  const mainBefore = await main.boundingBox();

  await sidebar.hover({ position: { x: 24, y: 120 } });
  await expect(sidebar).toHaveAttribute('data-peek', 'true');
  await expect.poll(async () => Math.round((await panel.boundingBox())?.width ?? 0)).toBe(256);
  await expect.poll(async () => Math.round((await sidebar.boundingBox())?.width ?? 0)).toBe(56);
  const mainAfter = await main.boundingBox();
  expect(Math.round(mainAfter?.x ?? 0)).toBe(Math.round(mainBefore?.x ?? 0));
  expect(errors).toEqual([]);
});

test('mobile 390x844 has no horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const errors = trackErrors(page);
  await page.goto('/blog/tech/home-wifi-router-broadband-india-guide/');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
  expect(errors).toEqual([]);
});

test('Pagefind search finds tech posts', async ({ page }) => {
  await page.goto('/blog/tech/');
  await page.getByRole('button', { name: /Search tech guides/i }).click();
  const input = page.getByPlaceholder('Search tech guides...');
  await input.fill('subnet');
  await expect(page.getByText(/IPv4 subnetting/i).first()).toBeVisible({ timeout: 10_000 });
});

test('theme defaults to light and retains explicit dark and system choices', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/blog/tech/');
  const root = page.locator('html');
  const themeColor = page.locator('meta[name="theme-color"]');
  const themeMenu = page.locator('summary[aria-label="Theme"]');
  const status = page.locator('[data-oriz-theme-status]');

  await expect(page.locator('[data-theme-choice="light"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(root).not.toHaveClass(/\bdark\b/);
  await expect(themeColor).toHaveAttribute('content', '#f7f5f0');
  expect(await page.evaluate(() => localStorage.getItem('theme'))).toBeNull();

  await themeMenu.click();
  await page.locator('[data-theme-choice="dark"]').click();
  await expect(status).toHaveText('Theme preference saved.');
  await expect(root).toHaveClass(/\bdark\b/);
  await expect(themeColor).toHaveAttribute('content', '#111820');
  await page.reload();
  await expect(page.locator('[data-theme-choice="dark"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(root).toHaveClass(/\bdark\b/);

  await themeMenu.click();
  await page.locator('[data-theme-choice="system"]').click();
  await expect(status).toHaveText('Theme preference saved.');
  expect(await page.evaluate(() => localStorage.getItem('theme'))).toBe('system');
  await page.emulateMedia({ colorScheme: 'light' });
  await expect(root).not.toHaveClass(/\bdark\b/);
  await expect(themeColor).toHaveAttribute('content', '#f7f5f0');
  await page.goto('/blog/tech/online-fraud-scams-india-guide/');
  await expect(page.locator('[data-theme-choice="system"]')).toHaveAttribute('aria-pressed', 'true');
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(root).toHaveClass(/\bdark\b/);
  await expect(themeColor).toHaveAttribute('content', '#111820');
});
