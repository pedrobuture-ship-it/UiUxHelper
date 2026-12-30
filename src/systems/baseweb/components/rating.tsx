import { useState } from 'react'
import { EmoticonRating, StarRating, type StarRatingProps } from 'baseui/rating'
import { flag, jsx, num, propTable } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, state, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState<number | undefined>(4)
  const shared = { value, onChange: (e: { value: number }) => setValue(e.value), size: Number(values.size), readOnly: values.readOnly as boolean }
  return values.kind === 'stars' ? <StarRating {...shared} numItems={Number(values.numItems)} /> : <EmoticonRating {...shared} />
}

const doc: ComponentDoc = {
  controls: [
    choice('kind', 'Formato', 'stars', [['stars', 'Estrelas'], ['faces', 'Carinhas', 'Cinco níveis de satisfação.']], { prop: false }),
    range('numItems', 'Estrelas', 5, [3, 10, 1]),
    choice('size', 'Tamanho', '32', [['22', 'P'], ['32', 'M'], ['44', 'G']]),
    bool('readOnly', 'Só leitura'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="Avaliação por estrelas ou carinhas, para dar ou mostrar uma nota." tips={['Diga o que está sendo avaliado.', 'Em modo de leitura, mostre também o número.']} />,
  code: (v) => {
    const name = v.kind === 'stars' ? 'StarRating' : 'EmoticonRating'
    return example({
      from: 'rating',
      imports: [name],
      extraImports: [useStateImport],
      setup: [state('value', '4')],
      body: jsx(name, [{ key: 'kind', text: 'value={value}' }, { text: 'onChange={(e) => setValue(e.value)}' }, v.kind === 'stars' && num('numItems', v.numItems), num('size', v.size), flag('readOnly', v.readOnly)]),
    })
  },
  props: propTable<StarRatingProps>()([
    { name: 'value', type: 'number', default: '—', description: 'Nota.' },
    { name: 'onChange', type: '({ value }) => void', default: '—', description: 'Mudança.' },
    { name: 'numItems', type: 'number', default: '5', description: 'Quantas estrelas.' },
    { name: 'size', type: 'number', default: '22 nas estrelas', description: 'Lado de cada item.' },
    { name: 'readOnly', type: 'boolean', default: 'false', description: 'Só mostra.' },
  ]),
}
export default doc
