import { test, expect } from '@playwright/test'
import { faker } from '@faker-js/faker'
import { LoginPage } from '../pages/login.page'
import { Mission } from '../support/types.interface.ts'
import { DashPage } from '../pages/dash.page.ts'
import { RegisterPage } from '../pages/register.page.ts'
import { Navbar } from '../pages/components/navbar'
import { Toast } from '../pages/components/toast.ts'
import { insertMission, deleteMission, deleteReservation, deleteTicket } from '../support/db.ts'

let loginPage: LoginPage
let dashPage: DashPage
let registerPage: RegisterPage
let navbar: Navbar
let toast: Toast

test.beforeEach(async ({ page }) => {
    const adminData = { email: 'buzz@lunarpass.dev', password: 'pwd123' }

    loginPage = new LoginPage(page)
    dashPage = new DashPage(page)
    registerPage = new RegisterPage(page)

    navbar = new Navbar(page)
    toast = new Toast(page)

    await loginPage.go()
    await loginPage.login(adminData.email, adminData.password)
    await expect(navbar.logout).toBeVisible({ timeout: 10_000 }) // explicit timeout
})

test.describe('misison control', () => {

    test('should create a new mission', async ({ page }) => {

        const mission: Mission = {
            id: 'LP-2701Z',
            rocket: 'Starship',
            baseId: 'aurora',
            departureDate: '2027-01-30',
            returnDate: '2027-02-06',
            price: 1000.00
        }

        await deleteReservation(mission.id)
        await deleteTicket(mission.id)
        await deleteMission(mission.id)

        await dashPage.addNewMissionButton.click()
        await expect(registerPage.title).toBeVisible()

        await registerPage.submit(mission)
        await expect(toast.message).toContainText('A nova missão foi adicionada ao catálogo e já está disponível para reservas.')
    })

    test('should show validation error when entering an invalid mission ID', async ({ page }) => {

        const mission: Mission = {
            id: 'XPTO123',
            rocket: 'Starship',
            baseId: 'aurora',
            departureDate: '2027-01-30',
            returnDate: '2027-02-06',
            price: 1000.00
        }

        await dashPage.addNewMissionButton.click()
        await expect(registerPage.title).toBeVisible()

        await registerPage.submit(mission)
        await expect(registerPage.alert).toHaveText('Use o formato LP-0000')
    })

    test('should not create a new mission when entering a duplicate mission ID', async ({ page }) => {

        const mission: Mission = {
            id: 'LP-0127Z',
            rocket: 'Starship',
            baseId: 'aurora',
            departureDate: '2027-01-30',
            returnDate: '2027-02-06',
            price: 1000.00
        }

        await deleteReservation(mission.id)
        await deleteTicket(mission.id)
        await deleteMission(mission.id)
        await insertMission(mission)

        await dashPage.addNewMissionButton.click()
        await expect(registerPage.title).toBeVisible()
        await registerPage.submit(mission)

        await expect(registerPage.alert).toHaveText('Já existe uma missão com este ID.')
    })
})