import { test, expect } from '@playwright/test'

test('Verify browser tab title displays "Lunar Pass — Passagens para a Lua"', async ({ page }) => {
  await page.goto('http://localhost:3000/')

  await expect(page).toHaveTitle("Lunar Pass — Passagens para a Lua")
})

test('Verify slogan displays "Sua viagem para a Lua começa aqui."', async ({ page }) => {
  await page.goto('http://localhost:3000/')

  const slogan = page.getByRole('heading', { name: 'Sua viagem para a Lua começa aqui.' })
  await expect(slogan).toBeVisible()
})
