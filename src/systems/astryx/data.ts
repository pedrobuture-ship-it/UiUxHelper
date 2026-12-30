/** Dados inventados usados em vários exemplos. */
export const cities = ['Aracaju', 'Belém', 'Belo Horizonte', 'Brasília', 'Curitiba', 'Fortaleza', 'Manaus', 'Porto Alegre', 'Recife', 'Salvador'].map((label) => ({ id: label, label }))

export const orders = [
  { id: '1041', cliente: 'Ana Prado', status: 'Pago', valor: 189.9 },
  { id: '1042', cliente: 'Bruno Lima', status: 'Pendente', valor: 72 },
  { id: '1043', cliente: 'Carla Souza', status: 'Pago', valor: 420.5 },
  { id: '1044', cliente: 'Davi Rocha', status: 'Cancelado', valor: 36.4 },
  { id: '1045', cliente: 'Elisa Nunes', status: 'Pago', valor: 98 },
]

/** Imagem inventada (montanha e sol), desenhada aqui mesmo para não depender de foto de ninguém. */
export const picture = (sky: string, hill: string) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" fill="${sky}"/><circle cx="68" cy="28" r="12" fill="#ffd45e"/><path d="M0 96V64l30-28 24 26 12-10 30 28v16z" fill="${hill}"/></svg>`)}`

export const people = ['Ana Prado', 'Bruno Lima', 'Carla Souza', 'Davi Rocha', 'Elisa Nunes'] as const
