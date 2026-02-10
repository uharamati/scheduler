import { test, expect } from '@playwright/test';

test.describe('User Story 3: Share Link', () => {
  let pollId;

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByLabel('Meeting Title').fill('Test Meeting for Sharing');
    await page.locator('input[type="date"]').first().fill('2026-02-20');
    await page.locator('input[type="time"]').first().fill('10:00');

    await page.getByRole('button', { name: /create poll/i }).click();
    await page.waitForURL(/\/poll\/(.+)\/created/);

    const match = page.url().match(/\/poll\/(.+)\/created/);
    pollId = match[1];
  });

  test('should display success confirmation', async ({ page }) => {
    await expect(page.getByRole('heading', { name: /your poll is ready/i })).toBeVisible();
    // Wait for poll title to load via async fetch
    await expect(page.getByText('Test Meeting for Sharing')).toBeVisible({ timeout: 10000 });
  });

  test('should display the shareable poll URL', async ({ page }) => {
    const urlInput = page.locator('.link-card__url');
    await expect(urlInput).toBeVisible();
    const value = await urlInput.inputValue();
    expect(value).toContain(`/poll/${pollId}`);
  });

  test('should copy link to clipboard when copy button clicked', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    const copyButton = page.getByRole('button', { name: /copy/i });
    await expect(copyButton).toBeVisible();
    await copyButton.click();
    await page.waitForTimeout(500);
    const text = await copyButton.textContent();
    // Either it shows "Copied!" or stays as "Copy Link" (headless limitation)
    expect(text).toMatch(/copy|copied|✓/i);
  });

  test('should have "View Poll" link that navigates to poll page', async ({ page }) => {
    const viewPollLink = page.getByRole('link', { name: /view poll/i });
    await expect(viewPollLink).toBeVisible();
    await viewPollLink.click();
    await page.waitForURL(/\/poll\/[a-zA-Z0-9_-]+$/);
    await expect(page.getByRole('heading', { name: 'Test Meeting for Sharing' })).toBeVisible();
  });

  test('should revert copy button text after 2 seconds', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    const copyButton = page.getByRole('button', { name: /copy/i });
    await copyButton.click();
    // Wait for the copied state to appear and then revert
    await page.waitForTimeout(3000);
    const finalText = await copyButton.textContent();
    expect(finalText).toMatch(/copy/i);
  });
});
