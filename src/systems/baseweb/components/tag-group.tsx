import { useState } from 'react'
import { Tag } from 'baseui/tag'
import { TagGroup, type TagGroupProps } from 'baseui/tag-group'
import { flag, line, propTable } from '../../code'
import { bool, choice, select } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, from } from '../kit'

const all = ['Carro', 'Moto', 'Bicicleta', 'Patinete', 'Ônibus', 'Metrô', 'Trem', 'Balsa']

function Demo({ values }: { values: Values }) {
  const [tags, setTags] = useState(all)
  return (
    <div style={{ width: Number(values.wrap ? 300 : 480), maxWidth: '100%' }}>
      <TagGroup wrap={values.wrap as boolean} size={values.size as TagGroupProps['size']} hierarchy={values.hierarchy as TagGroupProps['hierarchy']}>
        {tags.map((t) => (
          <Tag key={t} onActionClick={() => setTags(tags.filter((x) => x !== t))}>
            {t}
          </Tag>
        ))}
      </TagGroup>
      {tags.length < all.length && (
        <button type="button" className="again" onClick={() => setTags(all)}>
          Restaurar
        </button>
      )}
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('hierarchy', 'Peso', 'secondary', [['primary', 'Forte'], ['secondary', 'Suave']]),
    select('size', 'Tamanho', 'small', ['xSmall', 'small', 'medium', 'large']),
    bool('wrap', 'Quebrar linha', true),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="O grupo dá o espaçamento e o tamanho iguais a um conjunto de tags, com rolagem ou quebra de linha." tips={['Bom para filtros aplicados, com remoção um a um.']} />,
  code: (v) =>
    example({
      from: 'tag-group',
      imports: ['TagGroup'],
      extraImports: [from('tag', 'Tag')],
      body: [
        line(['<TagGroup', v.hierarchy !== 'secondary' && ` hierarchy="${v.hierarchy}"`, v.size !== 'small' && ` size="${v.size}"`, flag('wrap', v.wrap) && ' wrap', '>'].filter(Boolean).join(''), v.wrap ? 'wrap' : v.size !== 'small' ? 'size' : 'hierarchy'),
        ...all.slice(0, 3).map((t) => line(`  <Tag onActionClick={() => {}}>${t}</Tag>`)),
        line('</TagGroup>'),
      ],
    }),
  props: propTable<TagGroupProps>()([
    { name: 'children', type: 'Tag[]', default: 'obrigatório', description: 'As tags.' },
    { name: 'wrap', type: 'boolean', default: 'false', description: 'Quebra em várias linhas.' },
    { name: 'size', type: 'SIZE', default: "'small'", description: 'Tamanho de todas.' },
    { name: 'hierarchy', type: "'primary' | 'secondary'", default: "'secondary'", description: 'Peso de todas.' },
  ]),
}
export default doc
