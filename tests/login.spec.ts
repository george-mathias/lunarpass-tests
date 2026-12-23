import { test, expect } from '../support'

test.beforeEach(async ({ app }) => {
    await app.loginPage.go()
});

test('Verify user can authenticate to Mission Control', async ({ app }) => {
    const adminData = { email: 'buzz@lunarpass.dev', password: 'pwd123' }
    await app.loginPage.login(adminData.email, adminData.password)
    await expect(app.navbar.logout).toBeVisible()
})

test('Verify user cannot authenticate to Mission Control using wrong password', async ({ app }) => {
    const adminData = { email: 'buzz@lunarpass.dev', password: '123pwd' }
    await app.loginPage.login(adminData.email, adminData.password)
    await expect(app.loginPage.alert).toHaveText('E-mail ou senha inválidos.')
})

test('Verify user cannot authenticate to Mission Control using unregistered email', async ({ app }) => {
    const adminData = { email: 'buss@lunarpass.dev', password: 'pwd123' }
    await app.loginPage.login(adminData.email, adminData.password)
    await expect(app.loginPage.alert).toHaveText('E-mail ou senha inválidos.')
})

test('Verify user cannot authenticate to Mission Control using blank password', async ({ app }) => {
    const adminData = { email: 'buss@lunarpass.dev', password: '' }
    await app.loginPage.login(adminData.email, adminData.password)
    await expect(app.loginPage.alert).toHaveText('Informe a senha')
})

test('Verify user cannot authenticate to Mission Control using blank email', async ({ app }) => {
    const adminData = { email: '', password: 'pwd123' }
    await app.loginPage.login(adminData.email, adminData.password)
    await expect(app.loginPage.alert).toHaveText('Informe um e-mail válido')
})

test('Verify user cannot authenticate to Mission Control using blank email and password', async ({ app }) => {
    const adminData = { email: '', password: '' }
    await app.loginPage.login(adminData.email, adminData.password)
    await expect(app.loginPage.alert).toHaveText('Informe um e-mail válido')
})