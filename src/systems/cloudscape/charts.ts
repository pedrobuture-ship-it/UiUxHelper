/** Dados inventados e textos comuns dos gráficos. */
export const hours = [0, 1, 2, 3, 4, 5].map((h) => new Date(2026, 0, 1, 8 + h))

export const series = (values: number[]) => hours.map((x, i) => ({ x, y: values[i] }))

export const incoming = [32, 48, 61, 55, 72, 64]
export const outgoing = [28, 40, 58, 57, 66, 68]

export const hourLabel = (date: Date) => `${date.getHours()}h`

export const days = ['seg', 'ter', 'qua', 'qui', 'sex']
export const byDay = (values: number[]) => days.map((x, i) => ({ x, y: values[i] }))
