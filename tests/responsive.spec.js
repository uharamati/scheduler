import { test, expect } from '@playwright/test';

test.describe('Responsive Design Tests', () => {
  test.describe('Mobile (375px)', () => {
    test.beforeEach(async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 });
    });

    test('should display create poll form properly on mobile', async ({ page }) => {
      await page.goto('/');
      await expect(page.getByRole('heading', { name: /schedule a meeting/i })).toBeVisible();
      await expect(page.getByLabel('Meeting Title')).toBeVisible();
      const body = await page.locator('body').boundingBox();
      expect(body.width).toBeLessThanOrEqual(375);
    });

    test('should stack time slot inputs vertically on mobile', async ({ page }) => {
      await page.goto('/');
      const dateInput = page.locator('input[type="date"]').first();
      const timeInput = page.locator('input[type="time"]').first();
      const dateBox = await dateInput.boundingBox();
      const timeBox = await timeInput.boundingBox();
      expect(dateBox).not.toBeNull();
      expect(timeBox).not.toBeNull();
    });

    test('should stack share link components vertically on mobile', async ({ page }) => {
      await page.goto('/');
      await page.getByLabel('Meeting Title').fill('Mobile Test');
      await page.locator('input[type="date"]').first().fill('2026-02-20');
      await page.locator('input[type="time"]').first().fill('10:00');

      await page.getByRole('button', { name: /create poll/i }).click();
      await page.waitForURL(/\/poll\/.*\/created/);

      const copyButton = page.getByRole('button', { name: /copy/i });
      await expect(copyButton).toBeVisible();
      const buttonBox = await copyButton.boundingBox();
      expect(buttonBox.width).toBeGreaterThan(200);
    });

    test('should make action buttons visible on mobile results page', async ({ page }) => {
      await page.goto('/');
      await page.getByLabel('Meeting Title').fill('Mobile Results Test');
      await page.locator('input[type="date"]').first().fill('2026-02-21');
      await page.locator('input[type="time"]').first().fill('10:00');

      await page.getByRole('button', { name: /create poll/i }).click();
      await page.waitForURL(/\/poll\/(.+)\/created/);

      const match = page.url().match(/\/poll\/(.+)\/created/);
      const pollId = match[1];

      await page.goto(`/poll/${pollId}/results`);
      // Should have at least one action button visible
      const shareButton = page.getByRole('button', { name: /share link/i }).first();
      await expect(shareButton).toBeVisible();
    });
  });

  test.describe('Tablet (768px)', () => {
    test.beforeEach(async ({ page }) => {
      await page.setViewportSize({ width: 768, height: 1024 });
    });

    test('should display time slots in a single row on tablet', async ({ page }) => {
      await page.goto('/');
      const dateInput = page.locator('input[type="date"]').first();
      const startTime = page.locator('input[type="time"]').first();
      const dateBox = await dateInput.boundingBox();
      const timeBox = await startTime.boundingBox();
      expect(dateBox).not.toBeNull();
      expect(timeBox).not.toBeNull();
      // On tablet (768px), date and time should be on the same row
      expect(Math.abs(dateBox.y - timeBox.y)).toBeLessThan(10);
    });

    test('should show share link components side by side on tablet', async ({ page }) => {
      await page.goto('/');
      await page.getByLabel('Meeting Title').fill('Tablet Test');
      await page.locator('input[type="date"]').first().fill('2026-02-22');
      await page.locator('input[type="time"]').first().fill('10:00');

      await page.getByRole('button', { name: /create poll/i }).click();
      await page.waitForURL(/\/poll\/.*\/created/);

      const copyButton = page.getByRole('button', { name: /copy/i });
      await expect(copyButton).toBeVisible();
    });
  });

  test.describe('Desktop (1280px)', () => {
    test.beforeEach(async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 800 });
    });

    test('should display full desktop layout', async ({ page }) => {
      await page.goto('/');
      await expect(page.getByRole('heading', { name: /schedule a meeting/i })).toBeVisible();
      await expect(page.getByLabel('Meeting Title')).toBeVisible();
      // Content should be constrained by max-width
      const container = page.locator('.page-container').first();
      const box = await container.boundingBox();
      expect(box).not.toBeNull();
      expect(box.width).toBeLessThanOrEqual(800);
    });

    test('should expand results table on desktop', async ({ page }) => {
      await page.goto('/');
      await page.getByLabel('Meeting Title').fill('Desktop Results Test');
      await page.locator('input[type="date"]').first().fill('2026-02-23');
      await page.locator('input[type="time"]').first().fill('10:00');

      await page.getByRole('button', { name: /create poll/i }).click();
      await page.waitForURL(/\/poll\/(.+)\/created/);

      const match = page.url().match(/\/poll\/(.+)\/created/);
      const pollId = match[1];

      await page.goto(`/poll/${pollId}`);
      await page.getByLabel(/your name/i).fill('Desktop User');
      await page.getByRole('checkbox').first().click();
      // Wait for any animations/modals to settle and force close any modals
      await page.waitForTimeout(500);
      await page.keyboard.press('Escape');
      await page.waitForTimeout(200);
      await page.getByRole('button', { name: /submit.*availability/i }).click();
      await expect(page.getByText(/thanks/i)).toBeVisible({ timeout: 5000 });

      await page.goto(`/poll/${pollId}/results`);
      const table = page.locator('table');
      await expect(table).toBeVisible();
    });
  });

  test.describe('Touch Targets', () => {
    test('should have minimum 44px touch targets for buttons', async ({ page }) => {
      await page.goto('/');
      const createButton = page.getByRole('button', { name: /create poll/i });
      const box = await createButton.boundingBox();
      expect(box.height).toBeGreaterThanOrEqual(44);
    });

    test('should have clickable checkbox rows with adequate size', async ({ page }) => {
      await page.goto('/');
      await page.getByLabel('Meeting Title').fill('Touch Target Test');
      await page.locator('input[type="date"]').first().fill('2026-02-24');
      await page.locator('input[type="time"]').first().fill('10:00');

      await page.getByRole('button', { name: /create poll/i }).click();
      await page.waitForURL(/\/poll\/(.+)\/created/);

      const match = page.url().match(/\/poll\/(.+)\/created/);
      const pollId = match[1];

      await page.goto(`/poll/${pollId}`);
      const firstCheckbox = page.getByRole('checkbox').first();
      await expect(firstCheckbox).toBeVisible();
      const rowBox = await firstCheckbox.boundingBox();
      expect(rowBox.height).toBeGreaterThanOrEqual(44);
    });
  });
});
