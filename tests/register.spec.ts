import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/login.page'
import { Navbar } from '../pages/components/navbar'
import { faker } from '@faker-js/faker'

let loginPage: LoginPage
let navbar: Navbar

test.beforeEach(async ({ page }) => {
    const adminData = { email: 'buzz@lunarpass.dev', password: 'pwd123' }

    loginPage = new LoginPage(page)
    navbar = new Navbar(page)

    await loginPage.go()
    await loginPage.login(adminData.email, adminData.password)
    await expect(navbar.logout).toBeVisible({ timeout: 10_000 }) // explicit timeout
})

test.describe('misison control', () => {

    test('create a new mission', async ({ page }) => {
        const missionId = faker.helpers.fromRegExp('LP-[0-9]{4}[A-Z]')

        await page.getByRole('link', { name: 'Nova missão' }).click()
        await expect(page.getByRole('heading', { name: 'Programar missão' })).toBeVisible()

        await page.getByRole('textbox', { name: 'ID da missão' }).fill(missionId)
        await page.getByRole('textbox', { name: 'Foguete' }).fill('Letuce')
        await page.getByLabel('Base lunar').selectOption('aurora')
        await page.getByRole('textbox', { name: 'Data de partida' }).fill('2027-01-30')
        await expect(page.getByTestId('mission-form-return-date')).toContainText('06 de fev. de 2027')

        await page.getByRole('spinbutton', { name: 'Preço por passagem (USD)' }).fill('1550')
        await page.getByRole('button', { name: 'Salvar missão' }).click()
        await expect(page.getByText('A nova missão foi adicionada')).toBeVisible()
    })
})