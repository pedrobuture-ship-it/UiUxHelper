/** Dados de exemplo usados por mais de um componente. */
export const PLACES = [
  {
    value: 'sul',
    label: 'Sul',
    children: [
      { value: 'pr', label: 'Paraná', children: [{ value: 'curitiba', label: 'Curitiba' }, { value: 'londrina', label: 'Londrina' }] },
      { value: 'sc', label: 'Santa Catarina', children: [{ value: 'floripa', label: 'Florianópolis' }] },
    ],
  },
  {
    value: 'nordeste',
    label: 'Nordeste',
    children: [{ value: 'pe', label: 'Pernambuco', children: [{ value: 'recife', label: 'Recife' }, { value: 'olinda', label: 'Olinda' }] }],
  },
]

/** A mesma lista, como aparece no código de exemplo. */
export const PLACES_CODE = [
  'const options = [',
  '  {',
  "    value: 'sul',",
  "    label: 'Sul',",
  '    children: [',
  "      { value: 'pr', label: 'Paraná', children: [{ value: 'curitiba', label: 'Curitiba' }] },",
  "      { value: 'sc', label: 'Santa Catarina', children: [{ value: 'floripa', label: 'Florianópolis' }] },",
  '    ],',
  '  },',
  ']',
]

/** Desenho próprio usado onde o exemplo pede uma imagem: nada é baixado. */
export const picture = (sky = '#d9e1ff', hill = '#0052d9', width = 320, height = 200) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice"><rect width="320" height="200" fill="${sky}"/><circle cx="236" cy="56" r="24" fill="#e37318"/><path d="M0 200 100 82l66 74 46-52 108 96z" fill="${hill}"/></svg>`,
  )}`
