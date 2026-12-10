import type { Page } from '@playwright/test';
import { expect, test, type App } from './fixtures';

const visitors = (page: Page) => page.locator('[data-explain="visitor"]');

/** Horizontal centres of the stage and the cluster box. */
const centres = (page: Page) =>
  page.evaluate(() => {
    const mid = (sel: string) => {
      const r = document.querySelector(sel)!.getBoundingClientRect();
      return (r.left + r.right) / 2;
    };
    return { stage: mid('.kl-stage'), cluster: mid('[data-explain="cluster"]') };
  });

const visitorSwitch = (page: Page) => page.getByRole('group', { name: 'Live visitors' });

/** The switch sits next to the menu button, no menu needed. */
async function setVisitors(_app: App, page: Page, choice: 'Show' | 'Hide') {
  await visitorSwitch(page).getByRole('tab', { name: choice }).click();
  await page.mouse.move(2, 2);
}

test('the Live visitors switch is always on screen once visitors are in the story', async ({ app, page }) => {
  await app.jumpTo('A Deployment');
  await expect(visitorSwitch(page)).toHaveCount(0);
  await app.jumpTo('A Service');
  await expect(visitorSwitch(page)).toBeVisible();
  await expect(app.menuButton).toHaveAttribute('aria-expanded', 'false');
  await setVisitors(app, page, 'Hide');
  await app.jumpTo('Let it run itself');
  await expect(visitorSwitch(page).getByRole('tab', { name: 'Hide' })).toHaveAttribute('aria-selected', 'true');
});

test('live visitors sit to the right of a centred cluster', async ({ app, page }) => {
  await app.jumpTo('Failure, unnoticed');
  await expect(visitors(page)).toBeVisible();
  const box = (await visitors(page).boundingBox())!;
  const cluster = (await page.locator('[data-explain="cluster"]').boundingBox())!;
  expect(box.x, 'visitors are right of the cluster').toBeGreaterThan(cluster.x + cluster.width);
  const c = await centres(page);
  expect(Math.abs(c.cluster - c.stage), 'cluster centred in the stage').toBeLessThan(2);
  await app.until(async () => (await app.dots('visit').count()) > 0, 5000, 'visitor requests');
});

test('hiding visitors removes their stream, keeps the cluster centred, and is remembered', async ({ app, page }) => {
  await app.jumpTo('Failure, unnoticed');
  await setVisitors(app, page, 'Hide');
  await expect(visitors(page)).toHaveCount(0);
  await app.wait(2000);
  await expect(app.dots('visit')).toHaveCount(0);
  const c = await centres(page);
  expect(Math.abs(c.cluster - c.stage), 'cluster centred in the stage').toBeLessThan(2);

  await page.reload();
  await expect(app.kicker).toHaveText('Failure, unnoticed');
  await app.wait(1500);
  await expect(visitors(page)).toHaveCount(0);

  await setVisitors(app, page, 'Show');
  await expect(visitors(page)).toBeVisible();
  await app.until(async () => (await app.dots('visit').count()) > 0, 5000, 'visitor requests');
});

test('"Let visitors in" shows them even when hidden', async ({ app, page }) => {
  await app.jumpTo('Visitors arrive');
  await setVisitors(app, page, 'Hide');
  await expect(visitors(page)).toHaveCount(0);
  await page.getByRole('button', { name: 'Let visitors in' }).click();
  await expect(visitors(page)).toBeVisible();
  await app.until(async () => (await app.dots('visit').count()) > 0, 5000, 'visitor requests');
});
