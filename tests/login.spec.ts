import { test, expect } from '@playwright/test'

test('Verify user can authenticate to Mission Control', async ({ page }) => {

    const adminData = {
        email: 'buzz@lunarpass.dev',
        password: 'pwd123'
    }

    await page.goto('http://localhost:3000/mission-control')

    const message = page.getByText('Entre para gerenciar as missões da Lunar Pass.')
    await expect(message).toBeVisible()

    await page.getByRole('textbox', { name: 'Informe seu email' }).fill(adminData.email)
    await page.getByRole('textbox', { name: 'Sua senha secreta' }).fill(adminData.password)
    
    // await page.getByPlaceholder('Informe seu email').fill(adminData.email)
    // await page.getByPlaceholder('Sua senha secreta').fill(adminData.password)

    // await page.locator('input[type=email]').fill(adminData.email)
    // await page.locator('input[type=password]').fill(adminData.password)

    await page.getByRole('button', { name: 'Entrar' }).click()

    const logoutButton = page.getByRole('button', { name: 'Sair' })
    await expect(logoutButton).toBeVisible()
})

test('Verify user cannot authenticate to Mission Control using wrong password', async ({ page }) => {

    const adminData = {
        email: 'buzz@lunarpass.dev',
        password: '123pwd'
    }

    await page.goto('http://localhost:3000/mission-control')

    const message = page.getByText('Entre para gerenciar as missões da Lunar Pass.')
    await expect(message).toBeVisible()

    await page.getByRole('textbox', { name: 'Informe seu email' }).fill(adminData.email)
    await page.getByRole('textbox', { name: 'Sua senha secreta' }).fill(adminData.password)
    await page.getByRole('button', { name: 'Entrar' }).click()

    const wrongEmailOrPasswordMessage = page.getByRole('alert')
    await expect(wrongEmailOrPasswordMessage).toHaveText('E-mail ou senha inválidos.')
})

test('Verify user cannot authenticate to Mission Control using unregistered email', async ({ page }) => {

    const adminData = {
        email: 'buss@lunarpass.dev',
        password: 'pwd123'
    }

    await page.goto('http://localhost:3000/mission-control')

    const message = page.getByText('Entre para gerenciar as missões da Lunar Pass.')
    await expect(message).toBeVisible()

    await page.getByRole('textbox', { name: 'Informe seu email' }).fill(adminData.email)
    await page.getByRole('textbox', { name: 'Sua senha secreta' }).fill(adminData.password)
    await page.getByRole('button', { name: 'Entrar' }).click()

    const wrongEmailOrPasswordMessage = page.getByRole('alert')
    await expect(wrongEmailOrPasswordMessage).toHaveText('E-mail ou senha inválidos.')
})