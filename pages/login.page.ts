import { Page, Locator, expect } from '@playwright/test'

export class LoginPage {

    readonly page: Page
    readonly alert: Locator
    readonly logoutButton: Locator

    constructor(page: Page) {
        this.page = page
        this.alert = page.getByRole('alert')
        this.logoutButton = page.getByRole('button', { name: 'Sair' })
    }

    async go() {
        await this.page.goto('http://localhost:3000/mission-control')

        const message = this.page.getByText('Entre para gerenciar as missões da Lunar Pass.')
        await expect(message).toBeVisible()
    }

    async login(email: string, password: string) {
        await this.page.getByRole('textbox', { name: 'Informe seu email' }).fill(email)
        await this.page.getByRole('textbox', { name: 'Sua senha secreta' }).fill(password)
        await this.page.getByRole('button', { name: 'Entrar' }).click()
    }
}