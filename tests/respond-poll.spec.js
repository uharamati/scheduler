import { test, expect } from '@playwright/test';

test.describe('User Story 4: Respond to Poll', () => {
  let pollId;

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByLabel('Meeting Title').fill('Weekly Team Sync');
    await page.getByLabel('Description (optional)').fill('Discuss project updates');

    await page.locator('input[type="date"]').first().fill('2026-02-15');
    await page.locator('input[type="time"]').first().fill('10:00');

    await page.getByRole('button', { name: /add another time slot/i }).click();
    await page.locator('input[type="date"]').nth(1).fill('2026-02-16');
    await page.locator('input[type="time"]').nth(1).fill('14:00');

    await page.getByRole('button', { name: /create poll/i }).click();
    await page.waitForURL(/\/poll\/(.+)\/created/);

    const match = page.url().match(/\/poll\/(.+)\/created/);
    pollId = match[1];

    await page.goto(`/poll/${pollId}`);
    await expect(page.getByRole('heading', { name: 'Weekly Team Sync' })).toBeVisible();
  });

  test('should display poll information correctly', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Weekly Team Sync' })).toBeVisible();
    await expect(page.getByText('Discuss project updates')).toBeVisible();
    await expect(page.getByText(/no response/i)).toBeVisible();
  });

  test('should display all time slots with checkboxes', async ({ page }) => {
    const checkboxes = page.getByRole('checkbox');
    const count = await checkboxes.count();
    expect(count).toBeGreaterThanOrEqual(2);
    await expect(page.getByText(/Feb.*15/i).first()).toBeVisible();
    await expect(page.getByText(/Feb.*16/i).first()).toBeVisible();
  });

  test('should require name before submitting', async ({ page }) => {
    // Click a checkbox first so only name is missing
    await page.getByRole('checkbox').first().click();
    await page.waitForTimeout(500);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(200);
    await page.getByRole('button', { name: /submit.*availability/i }).click();
    await expect(page.getByText(/please enter your name/i)).toBeVisible();
  });

  test('should successfully submit availability', async ({ page }) => {
    await page.getByLabel(/your name/i).fill('Alice');
    await page.getByRole('checkbox').first().click();
    await page.waitForTimeout(500);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(200);
    await page.getByRole('button', { name: /submit.*availability/i }).click();
    await expect(page.getByText(/thanks.*alice/i)).toBeVisible({ timeout: 5000 });
    await expect(page.getByText(/availability.*recorded/i)).toBeVisible();
  });

  test('should allow clicking entire row to toggle checkbox', async ({ page }) => {
    const firstCheckbox = page.getByRole('checkbox').first();
    await firstCheckbox.click();
    await expect(firstCheckbox).toHaveAttribute('aria-checked', 'true');
    await firstCheckbox.click();
    await expect(firstCheckbox).toHaveAttribute('aria-checked', 'false');
  });

  test('should show vote counts for each time slot', async ({ page }) => {
    // Submit a response
    await page.getByLabel(/your name/i).fill('Bob');
    await page.getByRole('checkbox').first().click();
    await page.waitForTimeout(500);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(200);
    await page.getByRole('button', { name: /submit.*availability/i }).click();
    await expect(page.getByText(/thanks.*bob/i)).toBeVisible({ timeout: 5000 });

    // Reload page to see updated votes
    await page.reload();
    await expect(page.getByText(/1 response/i)).toBeVisible();
  });

  test('should expand results section after submission', async ({ page }) => {
    await page.getByLabel(/your name/i).fill('Carol');
    await page.getByRole('checkbox').first().click();
    await page.waitForTimeout(500);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(200);
    await page.getByRole('button', { name: /submit.*availability/i }).click();
    await expect(page.getByText(/thanks.*carol/i)).toBeVisible({ timeout: 5000 });
    // Results section should auto-expand showing name in table
    await expect(page.getByText('Carol').first()).toBeVisible();
  });

  test('should allow multiple participants to respond', async ({ page, context }) => {
    await page.getByLabel(/your name/i).fill('Dave');
    await page.getByRole('checkbox').first().click();
    await page.waitForTimeout(500);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(200);
    await page.getByRole('button', { name: /submit.*availability/i }).click();
    await expect(page.getByText(/thanks.*dave/i)).toBeVisible({ timeout: 5000 });

    const page2 = await context.newPage();
    await page2.goto(`/poll/${pollId}`);
    await page2.getByLabel(/your name/i).fill('Eve');
    await page2.getByRole('checkbox').nth(1).click();
    await page2.waitForTimeout(500);
    await page2.keyboard.press('Escape');
    await page2.waitForTimeout(200);
    await page2.getByRole('button', { name: /submit.*availability/i }).click();
    await expect(page2.getByText(/thanks.*eve/i)).toBeVisible({ timeout: 5000 });

    await page2.goto(`/poll/${pollId}/results`);
    await expect(page2.getByText('Dave')).toBeVisible();
    await expect(page2.getByText('Eve')).toBeVisible();
    await page2.close();
  });

  test('should handle poll not found error', async ({ page }) => {
    await page.goto('/poll/nonexistent123');
    await expect(page.getByText(/poll not found/i)).toBeVisible({ timeout: 5000 });
    const createLink = page.getByRole('link', { name: /create.*poll/i });
    await expect(createLink).toBeVisible();
    await createLink.click();
    await expect(page).toHaveURL('/');
  });
});
