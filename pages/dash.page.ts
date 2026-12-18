import { Page, Locator } from '@playwright/test'

export class DashPage {

    readonly page: Page
    readonly addNewMissionButton: Locator

    constructor(page: Page) {
        this.page = page
        this.addNewMissionButton = page.getByRole('link', { name: 'Nova missão' })
    }
}
