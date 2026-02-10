import { test, expect } from '@playwright/test';

test.describe('User Story 1 & 2: Create Poll and Add Time Slots', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display create poll form with initial state', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Schedule a Meeting' })).toBeVisible();
    await expect(page.getByText('Pick some times, share the link, find out when everyone is free.')).toBeVisible();
    await expect(page.getByLabel('Meeting Title')).toBeVisible();
    await expect(page.getByLabel('Description (optional)')).toBeVisible();
    await expect(page.getByLabel('Meeting Length')).toBeVisible();
    const dateInputs = page.locator('input[type="date"]');
    await expect(dateInputs.first()).toBeVisible();
    await expect(page.getByRole('button', { name: /create poll/i })).toBeVisible();
  });

  test('should show validation error when title is empty', async ({ page }) => {
    await page.getByRole('button', { name: /create poll/i }).click();
    await expect(page.getByText(/please enter.*meeting title/i)).toBeVisible();
  });

  test('should add and remove time slots', async ({ page }) => {
    const initialSlots = await page.locator('input[type="date"]').count();
    await page.getByRole('button', { name: /add another time slot/i }).click();
    const afterAddSlots = await page.locator('input[type="date"]').count();
    expect(afterAddSlots).toBe(initialSlots + 1);

    const removeButtons = page.getByRole('button', { name: /remove/i });
    if (await removeButtons.count() > 0) {
      await removeButtons.first().click();
      const afterRemoveSlots = await page.locator('input[type="date"]').count();
      expect(afterRemoveSlots).toBe(afterAddSlots - 1);
    }
  });

  test('should enforce at least one time slot', async ({ page }) => {
    let removeButtons = page.getByRole('button', { name: /remove/i });
    let count = await removeButtons.count();
    while (count > 0) {
      await removeButtons.first().click();
      count = await removeButtons.count();
    }
    const slots = await page.locator('input[type="date"]').count();
    expect(slots).toBeGreaterThanOrEqual(1);
  });

  test('should successfully create a poll with valid data', async ({ page }) => {
    await page.getByLabel('Meeting Title').fill('Team Standup');
    await page.getByLabel('Description (optional)').fill('Weekly sync meeting');
    await page.getByLabel('Meeting Length').selectOption('30');

    await page.locator('input[type="date"]').first().fill('2026-02-15');
    await page.locator('input[type="time"]').first().fill('14:00');

    await page.getByRole('button', { name: /create poll/i }).click();
    await page.waitForURL(/\/poll\/.*\/created/);
    await expect(page.getByRole('heading', { name: /your poll is ready/i })).toBeVisible();
    // Wait for poll title to load via fetch
    await expect(page.getByText('Team Standup')).toBeVisible({ timeout: 10000 });
  });

  test('should create poll with multiple time slots', async ({ page }) => {
    await page.getByLabel('Meeting Title').fill('Team Meeting');
    await page.getByRole('button', { name: /add another time slot/i }).click();

    const dateInputs = page.locator('input[type="date"]');
    const timeInputs = page.locator('input[type="time"]');

    await dateInputs.nth(0).fill('2026-02-15');
    await timeInputs.nth(0).fill('10:00');

    await dateInputs.nth(1).fill('2026-02-16');
    await timeInputs.nth(1).fill('14:00');

    await page.getByRole('button', { name: /create poll/i }).click();
    await page.waitForURL(/\/poll\/.*\/created/);
    await expect(page.getByRole('heading', { name: /your poll is ready/i })).toBeVisible();
  });
});
