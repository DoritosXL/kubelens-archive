import type { Page } from '@playwright/test';
import { expect, test } from './fixtures';

const live = (page: Page) => page.getByRole('button', { name: /^Live traffic/ });
const routes = (page: Page, kind: string) => page.locator(`[data-route="${kind}"]`);

const layout = (page: Page) =>
  page.evaluate(() => {
    const box = (sel: string) => document.querySelector(sel)!.getBoundingClientRect();
    const stage = box('.kl-stage');
    const cluster = box('[data-explain="cluster"]');
    return {
      offCentre: Math.abs((cluster.left + cluster.right) / 2 - (stage.left + stage.right) / 2),
      size: `${Math.round(cluster.width)}x${Math.round(cluster.height)}`,
    };
  });

test('the live light sits on the visitors\' screen and starts live', async ({ app, page }) => {
  await app.jumpTo('A Deployment');
  await expect(live(page)).toHaveCount(0);
  await app.jumpTo('A Service');
  await expect(page.locator('[data-explain="visitor"]').getByRole('button', { name: /^Live traffic/ })).toBeVisible();
  await expect(live(page)).toHaveAttribute('aria-pressed', 'true');
  await expect(live(page)).toHaveText('');
});

test('live traffic moves as dots, with the visitors right of a centred cluster', async ({ app, page }) => {
  await app.jumpTo('Failure, unnoticed');
  const visitors = (await page.locator('[data-explain="visitor"]').boundingBox())!;
  const cluster = (await page.locator('[data-explain="cluster"]').boundingBox())!;
  expect(visitors.x).toBeGreaterThan(cluster.x + cluster.width);
  expect((await layout(page)).offCentre).toBeLessThan(2);
  await app.until(async () => (await app.dots('visit').count()) > 0, 5000, 'visitor requests');
  await expect(routes(page, 'visit')).toHaveCount(0);
});

test('pausing swaps every dot for still arrows, without resizing, and is remembered', async ({ app, page }) => {
  await app.jumpTo('Failure, unnoticed');
  await app.until(async () => (await app.dots().count()) > 0, 5000, 'requests');
  const before = await layout(page);

  await live(page).click();
  await expect(live(page)).toHaveAttribute('aria-pressed', 'false');
  await page.mouse.move(2, 2);
  await app.wait(2000);
  await expect(app.dots()).toHaveCount(0);
  await expect(page.locator('[data-route]'), 'no arrows until a Service is hovered').toHaveCount(0);
  await page.hover('[data-explain="service"]');
  // Visitor → Service plus Service → each of the 3 pods.
  await expect(routes(page, 'visit')).toHaveCount(4);
  await page.mouse.move(2, 2);
  await expect(page.locator('[data-route]')).toHaveCount(0);
  expect(await layout(page), 'the scene keeps its size and place').toEqual(before);

  await page.reload();
  await expect(app.kicker).toHaveText('Failure, unnoticed');
  await app.wait(2000);
  await expect(live(page)).toHaveAttribute('aria-pressed', 'false');
  await expect(app.dots()).toHaveCount(0);

  await live(page).click();
  await app.until(async () => (await app.dots('visit').count()) > 0, 5000, 'visitor requests');
});

test('paused, hovering cart\'s Service shows encrypted and blocked calls', async ({ app, page }) => {
  await app.jumpTo('No sidecar, no entry');
  await live(page).click();
  await page.hover('[data-explain="service:cart"]');
  await app.until(async () => (await routes(page, 'mtls').count()) > 0, 8000, 'encrypted routes');
  await expect(app.dots()).toHaveCount(0);
  await expect(routes(page, 'plain')).toHaveCount(1); // the test pod's call gets through
  await page.getByRole('button', { name: 'Require mTLS' }).click();
  await page.hover('[data-explain="service:cart"]');
  await expect(routes(page, 'blocked')).toHaveCount(1);
  await expect(routes(page, 'plain')).toHaveCount(0);
});
