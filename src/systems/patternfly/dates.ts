/** Datas no formato brasileiro, para DatePicker e CalendarMonth (o padrão deles é AAAA-MM-DD). */
export const formatDate = (date: Date) => date.toLocaleDateString('pt-BR')

export function parseDate(value: string) {
  const [, day, month, year] = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value) ?? []
  const date = new Date(Number(year), Number(month) - 1, Number(day))
  return date.getDate() === Number(day) ? date : new Date(NaN)
}
