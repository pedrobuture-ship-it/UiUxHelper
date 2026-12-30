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
