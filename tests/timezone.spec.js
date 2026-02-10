import { test, expect } from '@playwright/test'

// Helper to create poll via API
async function createPoll(page) {
  const res = await page.request.post('/api/polls', {
    data: {
      title: 'Timezone Test Meeting',
      description: 'Testing timezone feature',
      duration: 60,
      organizerTimezone: 'America/New_York',
      timeSlots: [
        { date: '2026-02-15', startTime: '14:00' },
        { date: '2026-02-15', startTime: '15:00' },
        { date: '2026-02-16', startTime: '10:00' },
      ],
    },
  })
  const data = await res.json()
  return data.id
}

test.describe('Timezone Feature', () => {
  test('timezone bar is visible on respond page with dropdown', async ({ page }) => {
    const pollId = await createPoll(page)
    await page.goto(`/poll/${pollId}`)

    // Check timezone bar exists
    const tzBar = page.locator('.tz-bar')
    await expect(tzBar).toBeVisible()
    await expect(tzBar.locator('.tz-bar__label')).toHaveText('Your timezone:')

    // Check dropdown trigger exists
    const trigger = page.locator('.tz-selector__trigger')
    await expect(trigger).toBeVisible()

    // Open dropdown
    await trigger.click()
    await expect(page.locator('.tz-selector__dropdown')).toBeVisible()

    // Check search box exists
    await expect(page.locator('.tz-selector__search')).toBeVisible()
  })

  test('changing timezone updates time slots on respond page', async ({ page }) => {
    const pollId = await createPoll(page)
    await page.goto(`/poll/${pollId}`)

    // Check initial time (should be in detected timezone)
    const firstSlot = page.locator('.checkbox-row').first()
    const initialTime = await firstSlot.locator('.checkbox-row__label').textContent()

    // Change timezone to Tokyo
    await page.locator('.tz-selector__trigger').click()
    await page.locator('.tz-selector__search').fill('Tokyo')
    await page.waitForTimeout(300)
    await page.locator('.tz-selector__item:has-text("Tokyo")').first().click()

    // Wait for dropdown to close
    await expect(page.locator('.tz-selector__dropdown')).not.toBeVisible()

    // Check time has changed
    const newTime = await firstSlot.locator('.checkbox-row__label').textContent()
    expect(newTime).not.toBe(initialTime)

    // Tokyo is UTC+9, NYC is UTC-5 in winter → 14 hour difference
    // 2:00 PM EST = 4:00 AM JST (next day)
    expect(newTime).toContain('4:00 AM')
  })

  test('time slots are grouped by day', async ({ page }) => {
    const pollId = await createPoll(page)
    await page.goto(`/poll/${pollId}`)

    // Check day group headers exist
    const dayGroups = page.locator('.day-group')
    await expect(dayGroups).toHaveCount(2) // Feb 15 and Feb 16

    // Check first day group has header
    const firstDayGroup = dayGroups.first()
    const dayHeader = firstDayGroup.locator('.day-group__header')
    await expect(dayHeader).toBeVisible()
    await expect(dayHeader).toContainText('Feb')

    // Check slots under first day
    const slotsInFirstDay = firstDayGroup.locator('.checkbox-row')
    await expect(slotsInFirstDay).toHaveCount(2) // Two slots on Feb 15
  })

  test('timezone bar is visible on results page', async ({ page }) => {
    const pollId = await createPoll(page)

    // Submit a response first
    await page.request.post(`/api/polls/${pollId}/responses`, {
      data: {
        participantName: 'Test User',
        selectedSlotIds: [1],
      },
    })

    await page.goto(`/poll/${pollId}/results`)

    // Check timezone bar exists
    const tzBar = page.locator('.tz-bar')
    await expect(tzBar).toBeVisible()
    await expect(tzBar.locator('.tz-bar__label')).toHaveText('Your timezone:')

    // Check dropdown trigger exists
    const trigger = page.locator('.tz-selector__trigger')
    await expect(trigger).toBeVisible()
  })

  test('changing timezone updates results table', async ({ page }) => {
    const pollId = await createPoll(page)

    // Submit a response
    await page.request.post(`/api/polls/${pollId}/responses`, {
      data: {
        participantName: 'Test User',
        selectedSlotIds: [1],
      },
    })

    await page.goto(`/poll/${pollId}/results`)

    // Get initial time from first column header
    const firstColumnHeader = page.locator('.results-table thead th').nth(1)
    const initialTime = await firstColumnHeader.locator('.slot-time').textContent()

    // Change timezone to London
    await page.locator('.tz-selector__trigger').click()
    await page.locator('.tz-selector__search').fill('London')
    await page.waitForTimeout(300)
    await page.locator('.tz-selector__item:has-text("London")').first().click()

    // Wait for dropdown to close
    await expect(page.locator('.tz-selector__dropdown')).not.toBeVisible()

    // Check time has changed
    const newTime = await firstColumnHeader.locator('.slot-time').textContent()
    expect(newTime).not.toBe(initialTime)

    // London is UTC+0, NYC is UTC-5 in winter → 5 hour difference
    // 2:00 PM EST = 7:00 PM GMT
    expect(newTime).toContain('7:00 PM')
  })

  test('creating a poll still works with timezone', async ({ page }) => {
    await page.goto('/')

    // Fill in poll details
    await page.getByLabel('Meeting Title').fill('Test Meeting')

    const dateInputs = page.locator('input[type="date"]')
    const timeInputs = page.locator('input[type="time"]')

    await dateInputs.first().fill('2026-02-20')
    await timeInputs.first().fill('10:00')

    await page.getByRole('button', { name: /create poll/i }).click()

    // Should redirect to created page
    await expect(page).toHaveURL(/\/poll\/[^/]+\/created$/)
    await expect(page.getByText('Test Meeting')).toBeVisible()
  })

  test('submitting a response still works', async ({ page }) => {
    const pollId = await createPoll(page)
    await page.goto(`/poll/${pollId}`)

    // Fill name
    await page.getByLabel('Your Name').fill('Test User')

    // Select first time slot
    const checkboxes = page.getByRole('checkbox')
    await checkboxes.first().click()

    // Submit
    await page.getByRole('button', { name: /submit.*availability/i }).click()

    // Check success message
    await expect(page.getByText('Thanks, Test User!')).toBeVisible({ timeout: 5000 })
    await expect(page.getByText('Your availability has been recorded')).toBeVisible()
  })

  test('timezone dropdown closes on escape key', async ({ page }) => {
    const pollId = await createPoll(page)
    await page.goto(`/poll/${pollId}`)

    // Open dropdown
    await page.locator('.tz-selector__trigger').click()
    await expect(page.locator('.tz-selector__dropdown')).toBeVisible()

    // Press escape
    await page.keyboard.press('Escape')

    // Dropdown should close
    await expect(page.locator('.tz-selector__dropdown')).not.toBeVisible()
  })
})
