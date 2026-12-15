import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/login.page'
import { Navbar } from '../pages/components/navbar';

let loginPage: LoginPage
let navbar: Navbar

test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page)
    navbar = new Navbar(page)
    await loginPage.go()
});

test('Verify user can authenticate to Mission Control', async ({ page }) => {

    const adminData = { email: 'buzz@lunarpass.dev', password: 'pwd123' }

    await loginPage.login(adminData.email, adminData.password)

    await expect(navbar.logout).toBeVisible()
})

test('Verify user cannot authenticate to Mission Control using wrong password', async ({ page }) => {

    const adminData = { email: 'buzz@lunarpass.dev', password: '123pwd' }

    await loginPage.login(adminData.email, adminData.password)

    await expect(loginPage.alert).toHaveText('E-mail ou senha inválidos.')
})

test('Verify user cannot authenticate to Mission Control using unregistered email', async ({ page }) => {

    const adminData = { email: 'buss@lunarpass.dev', password: 'pwd123' }

    await loginPage.login(adminData.email, adminData.password)

    await expect(loginPage.alert).toHaveText('E-mail ou senha inválidos.')
})

test('Verify user cannot authenticate to Mission Control using blank password', async ({ page }) => {

    const adminData = { email: 'buss@lunarpass.dev', password: '' }

    await loginPage.login(adminData.email, adminData.password)

    await expect(loginPage.alert).toHaveText('Informe a senha')
})

test('Verify user cannot authenticate to Mission Control using blank email', async ({ page }) => {

    const adminData = { email: '', password: 'pwd123' }

    await loginPage.login(adminData.email, adminData.password)

    await expect(loginPage.alert).toHaveText('Informe um e-mail válido')
})

test('Verify user cannot authenticate to Mission Control using blank email and password', async ({ page }) => {

    const adminData = { email: '', password: '' }

    await loginPage.login(adminData.email, adminData.password)

    await expect(loginPage.alert).toHaveText('Informe um e-mail válido')
})