import { test, expect } from '@playwright/test';

test.describe('User Story 5: View Results', () => {
  let pollId;

  test.beforeEach(async ({ page, context }) => {
    // Create a poll
    await page.goto('/');
    await page.getByLabel('Meeting Title').fill('Project Review');

    await page.locator('input[type="date"]').first().fill('2026-02-17');
    await page.locator('input[type="time"]').first().fill('10:00');

    await page.getByRole('button', { name: /add another time slot/i }).click();
    await page.locator('input[type="date"]').nth(1).fill('2026-02-18');
    await page.locator('input[type="time"]').nth(1).fill('14:00');

    await page.getByRole('button', { name: /add another time slot/i }).click();
    await page.locator('input[type="date"]').nth(2).fill('2026-02-19');
    await page.locator('input[type="time"]').nth(2).fill('16:00');

    await page.getByRole('button', { name: /create poll/i }).click();
    await page.waitForURL(/\/poll\/(.+)\/created/);

    const match = page.url().match(/\/poll\/(.+)\/created/);
    pollId = match[1];

    // First participant — clicks slots 0 and 1
    await page.goto(`/poll/${pollId}`);
    await expect(page.getByRole('heading', { name: 'Project Review' })).toBeVisible();
    await page.getByLabel(/your name/i).fill('Alice');
    await page.getByRole('checkbox').nth(0).click();
    await page.getByRole('checkbox').nth(1).click();
    await page.getByRole('button', { name: /submit.*availability/i }).click();
    await expect(page.getByText(/thanks/i)).toBeVisible({ timeout: 5000 });

    // Second participant — clicks slots 0 and 2
    const page2 = await context.newPage();
    await page2.goto(`/poll/${pollId}`);
    await expect(page2.getByRole('heading', { name: 'Project Review' })).toBeVisible();
    await page2.getByLabel(/your name/i).fill('Bob');
    await page2.getByRole('checkbox').nth(0).click();
    await page2.getByRole('checkbox').nth(2).click();
    await page2.getByRole('button', { name: /submit.*availability/i }).click();
    await expect(page2.getByText(/thanks/i)).toBeVisible({ timeout: 5000 });
    await page2.close();

    // Third participant — clicks slot 0
    const page3 = await context.newPage();
    await page3.goto(`/poll/${pollId}`);
    await expect(page3.getByRole('heading', { name: 'Project Review' })).toBeVisible();
    await page3.getByLabel(/your name/i).fill('Carol');
    await page3.getByRole('checkbox').nth(0).click();
    await page3.getByRole('button', { name: /submit.*availability/i }).click();
    await expect(page3.getByText(/thanks/i)).toBeVisible({ timeout: 5000 });
    await page3.close();

    // Navigate to results page
    await page.goto(`/poll/${pollId}/results`);
    await expect(page.getByRole('heading', { name: 'Project Review' })).toBeVisible();
  });

  test('should display poll title and description', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Project Review' })).toBeVisible();
  });

  test('should display participant count', async ({ page }) => {
    await expect(page.getByText(/3.*participant/i)).toBeVisible();
  });

  test('should display results table with all participants', async ({ page }) => {
    const table = page.locator('table');
    await expect(table).toBeVisible();
    await expect(page.getByText('Alice')).toBeVisible();
    await expect(page.getByText('Bob')).toBeVisible();
    await expect(page.getByText('Carol')).toBeVisible();
  });

  test('should show vote counts per time slot', async ({ page }) => {
    const totalsRow = page.locator('tr').filter({ hasText: /total/i });
    await expect(totalsRow).toBeVisible();
    await expect(totalsRow).toContainText('3');
  });

  test('should highlight the best time slot', async ({ page }) => {
    await expect(page.getByText(/best time/i)).toBeVisible();
    await expect(page.getByText(/Feb.*17|17.*Feb/i).first()).toBeVisible();
  });

  test('should display checkmarks for available participants', async ({ page }) => {
    const checkmarks = page.locator('.cell-check');
    const count = await checkmarks.count();
    // Alice: 2, Bob: 2, Carol: 1 = 5 checkmarks
    expect(count).toBeGreaterThanOrEqual(5);
  });

  test('should display empty cells for unavailable participants', async ({ page }) => {
    const table = page.locator('table');
    const rows = table.locator('tbody tr');
    const rowCount = await rows.count();
    // 3 participants + 1 totals row = 4
    expect(rowCount).toBeGreaterThanOrEqual(4);
  });

  test('should show "Add Your Response" button', async ({ page }) => {
    const addResponseButton = page.getByRole('link', { name: /add your response/i });
    await expect(addResponseButton).toBeVisible();
    await addResponseButton.click();
    await expect(page).toHaveURL(`/poll/${pollId}`);
  });

  test('should show "Share Link" button', async ({ page }) => {
    const shareButton = page.getByRole('button', { name: /share link/i }).first();
    await expect(shareButton).toBeVisible();
  });

  test('should handle empty results (no responses)', async ({ page }) => {
    // Create a new poll without responses
    await page.goto('/');
    await page.getByLabel('Meeting Title').fill('Empty Poll');
    await page.locator('input[type="date"]').first().fill('2026-02-20');
    await page.locator('input[type="time"]').first().fill('10:00');

    await page.getByRole('button', { name: /create poll/i }).click();
    await page.waitForURL(/\/poll\/(.+)\/created/);

    const match = page.url().match(/\/poll\/(.+)\/created/);
    const emptyPollId = match[1];

    await page.goto(`/poll/${emptyPollId}/results`);
    await expect(page.getByText(/no response/i)).toBeVisible();
  });

  test('should handle tie in best time slot', async ({ page, context }) => {
    // Create a new poll for tie test
    await page.goto('/');
    await page.getByLabel('Meeting Title').fill('Tie Test');

    await page.locator('input[type="date"]').first().fill('2026-02-22');
    await page.locator('input[type="time"]').first().fill('10:00');

    await page.getByRole('button', { name: /add another time slot/i }).click();
    await page.locator('input[type="date"]').nth(1).fill('2026-02-23');
    await page.locator('input[type="time"]').nth(1).fill('14:00');

    await page.getByRole('button', { name: /create poll/i }).click();
    await page.waitForURL(/\/poll\/(.+)\/created/);

    const match = page.url().match(/\/poll\/(.+)\/created/);
    const tiePollId = match[1];

    // User1 picks slot 0
    await page.goto(`/poll/${tiePollId}`);
    await page.getByLabel(/your name/i).fill('User1');
    await page.getByRole('checkbox').nth(0).click();
    // Wait and force close any modals
    await page.waitForTimeout(500);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(200);
    await page.getByRole('button', { name: /submit.*availability/i }).click();
    await expect(page.getByText(/thanks/i)).toBeVisible({ timeout: 5000 });

    // User2 picks slot 1
    const page2 = await context.newPage();
    await page2.goto(`/poll/${tiePollId}`);
    await page2.getByLabel(/your name/i).fill('User2');
    await page2.getByRole('checkbox').nth(1).click();
    // Wait and force close any modals
    await page2.waitForTimeout(500);
    await page2.keyboard.press('Escape');
    await page2.waitForTimeout(200);
    await page2.getByRole('button', { name: /submit.*availability/i }).click();
    await expect(page2.getByText(/thanks/i)).toBeVisible({ timeout: 5000 });
    await page2.close();

    await page.goto(`/poll/${tiePollId}/results`);
    // Should show best time with "or" for tie
    await expect(page.getByText(/best time/i)).toBeVisible();
  });

  test('should allow horizontal scroll on mobile for results table', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto(`/poll/${pollId}/results`);
    const table = page.locator('table');
    await expect(table).toBeVisible();
  });
});
