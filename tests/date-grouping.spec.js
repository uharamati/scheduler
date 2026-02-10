import { test, expect } from '@playwright/test';

test.describe('Create Poll - Date Grouping Feature', () => {

  test('creates poll with one date and two different times', async ({ page }) => {
    await page.goto('/');

    // Fill in basic details
    await page.getByLabel('Meeting Title').fill('Team Standup');

    // Fill first date
    const dateInputs = page.locator('input[type="date"]');
    await dateInputs.first().fill('2026-02-15');

    // Fill first time
    const timeInputs = page.locator('input[type="time"]');
    await timeInputs.first().fill('14:00');

    // Add a second time to the same date
    await page.getByRole('button', { name: '+ Add time' }).first().click();

    // Fill second time
    await timeInputs.nth(1).fill('16:00');

    // Submit
    await page.getByRole('button', { name: 'Create Poll' }).click();

    // Should navigate to share page
    await expect(page).toHaveURL(/\/poll\/[^\/]+\/created/);

    // Extract poll ID and navigate to respond page to verify slots
    const pollId = page.url().match(/\/poll\/([^\/]+)\/created/)[1];
    await page.goto(`/poll/${pollId}`);

    // Verify both time slots appear
    const checkboxes = page.getByRole('checkbox');
    await expect(checkboxes).toHaveCount(2);

    // Verify the times are displayed (both should be Feb 15)
    await expect(page.locator('text=Sun, Feb 15')).toBeVisible();
    await expect(page.locator('text=2:00 PM to 3:00 PM')).toBeVisible();
    await expect(page.locator('text=4:00 PM to 5:00 PM')).toBeVisible();
  });

  test('creates poll with two dates, first with one time and second with two times', async ({ page }) => {
    await page.goto('/');

    // Fill in basic details
    await page.getByLabel('Meeting Title').fill('Project Kickoff');

    // First date group - one time
    const dateInputs = page.locator('input[type="date"]');
    await dateInputs.first().fill('2026-02-16');

    const timeInputs = page.locator('input[type="time"]');
    await timeInputs.first().fill('10:00');

    // Add second date group
    await page.getByRole('button', { name: '+ Add Another Date' }).click();

    // Second date group - two times
    await dateInputs.nth(1).fill('2026-02-17');
    await timeInputs.nth(1).fill('14:00');

    // Add second time to second date
    await page.getByRole('button', { name: '+ Add time' }).nth(1).click();
    await timeInputs.nth(2).fill('16:30');

    // Submit
    await page.getByRole('button', { name: 'Create Poll' }).click();

    // Should navigate to share page
    await expect(page).toHaveURL(/\/poll\/[^\/]+\/created/);

    // Navigate to respond page to verify all 3 slots
    const pollId = page.url().match(/\/poll\/([^\/]+)\/created/)[1];
    await page.goto(`/poll/${pollId}`);

    // Verify all three time slots appear
    const checkboxes = page.getByRole('checkbox');
    await expect(checkboxes).toHaveCount(3);

    // Verify both dates are displayed
    await expect(page.locator('text=Mon, Feb 16')).toBeVisible();
    await expect(page.locator('text=Tue, Feb 17')).toBeVisible();
  });

  test('adds time input when clicking "+ Add time" button', async ({ page }) => {
    await page.goto('/');

    // Initially should have one date group with one time input
    let timeInputs = page.locator('input[type="time"]');
    await expect(timeInputs).toHaveCount(1);

    // Click "+ Add time" button
    await page.getByRole('button', { name: '+ Add time' }).click();

    // Should now have two time inputs in the same date group
    timeInputs = page.locator('input[type="time"]');
    await expect(timeInputs).toHaveCount(2);

    // Verify they're in the same date card
    const dateCards = page.locator('.date-group-card');
    await expect(dateCards).toHaveCount(1);

    // Verify both time inputs are within the first date card
    const timesInCard = dateCards.first().locator('input[type="time"]');
    await expect(timesInCard).toHaveCount(2);
  });

  test('adds new date card when clicking "+ Add Another Date" button', async ({ page }) => {
    await page.goto('/');

    // Initially should have one date card
    let dateCards = page.locator('.date-group-card');
    await expect(dateCards).toHaveCount(1);

    // Click "+ Add Another Date" button
    await page.getByRole('button', { name: '+ Add Another Date' }).click();

    // Should now have two date cards
    dateCards = page.locator('.date-group-card');
    await expect(dateCards).toHaveCount(2);

    // Verify each date card has its own date input
    const dateInputs = page.locator('input[type="date"]');
    await expect(dateInputs).toHaveCount(2);

    // Verify second card has one time input by default
    const timeInputsInSecondCard = dateCards.nth(1).locator('input[type="time"]');
    await expect(timeInputsInSecondCard).toHaveCount(1);
  });

  test('removes time when clicking × button (multiple times per date)', async ({ page }) => {
    await page.goto('/');

    // Add a second time to the first date
    await page.getByRole('button', { name: '+ Add time' }).click();

    // Verify we have 2 time inputs
    let timeInputs = page.locator('input[type="time"]');
    await expect(timeInputs).toHaveCount(2);

    // Fill in the times so they're distinguishable
    await timeInputs.first().fill('10:00');
    await timeInputs.nth(1).fill('14:00');

    // Click the remove button for the first time (within the time row)
    const firstDateCard = page.locator('.date-group-card').first();
    const timeRows = firstDateCard.locator('.date-group-card__time-row');
    const firstRemoveButton = timeRows.first().locator('.time-slot-row__remove');
    await firstRemoveButton.click();

    // Should now have only 1 time input
    timeInputs = page.locator('input[type="time"]');
    await expect(timeInputs).toHaveCount(1);

    // Verify the remaining input has the second time value (since first was removed)
    await expect(timeInputs.first()).toHaveValue('14:00');
  });

});
