import { Pool } from 'pg'
import { Kysely, PostgresDialect, CamelCasePlugin } from 'kysely'
import { Mission, Reservation, Ticket } from './types.interface'

const connectionString = 'postgresql://postgres:bLxgp6X6g7iDIOKx@db.fxztapbhrsgknlwvcdzx.supabase.co:5432/postgres'

interface Database {
    missions: Mission,
    reservations: Reservation,
    tickets: Ticket
}

const dialect = new PostgresDialect({
    pool: new Pool({
        connectionString: connectionString,
        ssl: { rejectUnauthorized: false }
    })
})

export const db = new Kysely<Database>({
    dialect,
    plugins: [new CamelCasePlugin()]
})

export async function insertMission(mission: Mission) {
    await db
        .insertInto('missions')
        .values(mission)
        .execute()
}

export async function deleteMission(id: string) {
    await db
        .deleteFrom('missions')
        .where('id', '=', id)
        .execute()
}

export async function deleteReservation(missionId: string) {
    await db
        .deleteFrom('reservations')
        .where('missionId', '=', missionId)
        .execute()
}

export async function deleteTicket(missionId: string) {
    await db
        .deleteFrom('tickets')
        .where('missionId', '=', missionId)
        .execute()
}


// custom functions
export async function cleanMission(mission: Mission) {
    await deleteReservation(mission.id)
    await deleteTicket(mission.id)
    await deleteMission(mission.id)
}

export async function cleanAndInsertMission(mission: Mission) {
    await deleteReservation(mission.id)
    await deleteTicket(mission.id)
    await deleteMission(mission.id)
    await insertMission(mission)
}