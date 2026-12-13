import { test, expect } from '@playwright/test'

test('should have text: Lunar Pass', async ({ page }) => {
  await page.goto('http://localhost:3000/')

  await expect(page).toHaveTitle(/Lunar Pass/)
})
