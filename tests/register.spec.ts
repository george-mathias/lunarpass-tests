import { test, expect } from '../support'
import { Mission } from '../support/types.interface.ts'
import { cleanMission, cleanAndInsertMission } from '../support/db.ts'

test.beforeEach(async ({ app }) => {
    const adminData = { email: 'buzz@lunarpass.dev', password: 'pwd123' }

    await app.loginPage.go()
    await app.loginPage.login(adminData.email, adminData.password)
    await expect(app.navbar.logout).toBeVisible({ timeout: 10_000 }) // explicit timeout
})

test.describe('misison control', () => {

    test('should create a new mission', async ({ app }) => {

        const mission: Mission = {
            id: 'LP-2701Z',
            rocket: 'Starship',
            baseId: 'aurora',
            departureDate: '2027-01-30',
            returnDate: '2027-02-06',
            price: 1000.00
        }

        await cleanMission(mission)

        await app.dashPage.addNewMissionButton.click()
        await expect(app.registerPage.title).toBeVisible()

        await app.registerPage.submit(mission)
        await expect(app.toast.message).toContainText('A nova missão foi adicionada ao catálogo e já está disponível para reservas.')
    })

    test('should show validation error when entering an invalid mission ID', async ({ app }) => {

        const mission: Mission = {
            id: 'XPTO123',
            rocket: 'Starship',
            baseId: 'aurora',
            departureDate: '2027-01-30',
            returnDate: '2027-02-06',
            price: 1000.00
        }

        await app.dashPage.addNewMissionButton.click()
        await expect(app.registerPage.title).toBeVisible()

        await app.registerPage.submit(mission)
        await expect(app.registerPage.alert).toHaveText('Use o formato LP-0000')
    })

    test('should not create a new mission when entering a duplicate mission ID', async ({ app }) => {

        const mission: Mission = {
            id: 'LP-0127Z',
            rocket: 'Starship',
            baseId: 'aurora',
            departureDate: '2027-01-30',
            returnDate: '2027-02-06',
            price: 1000.00
        }

        await cleanAndInsertMission(mission)        

        await app.dashPage.addNewMissionButton.click()
        await expect(app.registerPage.title).toBeVisible()
        await app.registerPage.submit(mission)

        await expect(app.registerPage.alert).toHaveText('Já existe uma missão com este ID.')
    })
})