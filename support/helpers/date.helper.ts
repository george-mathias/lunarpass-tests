export function formatDate(date: string): string {
    const SHORT_MONTH_NAMES = [
        "jan", "fev", "mar", "abr", "mai", "jun",
        "jul", "ago", "set", "out", "nov", "dez",
    ] as const

    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date)
    if (!match) {
        throw new Error(`Invalid date: "${date}". Use the format YYYY-MM-DD.`)
    }

    const year = Number(match[1])
    const month = Number(match[2])
    const day = Number(match[3])

    // Validates if the date actually exists (e.g., rejects 2027-02-30)
    const parsedDate = new Date(Date.UTC(year, month - 1, day))
    const isValidDate =
        parsedDate.getUTCFullYear() === year &&
        parsedDate.getUTCMonth() === month - 1 &&
        parsedDate.getUTCDate() === day

    if (!isValidDate) {
        throw new Error(`Non-existent date: "${date}".`)
    }

    return `${String(day).padStart(2, "0")} de ${SHORT_MONTH_NAMES[month - 1]}. de ${year}`
}