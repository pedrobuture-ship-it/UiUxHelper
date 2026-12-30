import { Calendar, ChevronRight, Search } from 'baseui/icon'
import { ListHeading, ListItem, ListItemLabel, type ListProps } from 'baseui/list'
import { line, propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const rows = [['Aeroporto', 'Ontem, 18:20', Search, 'Search'], ['Trabalho', 'Segunda, 08:05', Calendar, 'Calendar']] as const

const doc: ComponentDoc = {
  controls: [
    bool('heading', 'Título da lista', true, { prop: false }),
    bool('description', 'Segunda linha', true, { prop: 'description' }),
    bool('artwork', 'Ícone', true, { prop: 'artwork' }),
    bool('end', 'Seta no fim', true, { prop: 'endEnhancer' }),
    choice('shape', 'Forma', 'DEFAULT', [['DEFAULT', 'Padrão'], ['ROUND', 'Arredondada']]),
    bool('sublist', 'Compacta'),
  ],
  Preview: ({ values }) => (
    <ul style={{ width: 340, maxWidth: '100%', padding: 0, margin: 0 }}>
      {!!values.heading && <ListHeading heading="Viagens recentes" subHeading="Últimos 7 dias" maxLines={1} />}
      {rows.map(([title, hint, Glyph]) => (
        <ListItem
          key={title}
          artwork={values.artwork ? ({ size }) => <Glyph size={size} /> : undefined}
          endEnhancer={values.end ? () => <ChevronRight size={20} /> : undefined}
          shape={values.shape as ListProps['shape']}
          sublist={values.sublist as boolean}
        >
          <ListItemLabel description={values.description && !values.sublist ? hint : undefined} sublist={values.sublist as boolean}>{title}</ListItemLabel>
        </ListItem>
      ))}
    </ul>
  ),
  Usage: () => <Usage intro="Lista de linhas iguais, com ícone, texto e algo no fim." tips={['Ponha os itens dentro de um ul.', 'O mesmo tipo de conteúdo na mesma posição em todas as linhas.', 'A versão compacta não mostra a segunda linha.']} />,
  code: (v) =>
    example({
      from: 'list',
      imports: v.heading ? ['ListHeading', 'ListItem', 'ListItemLabel'] : ['ListItem', 'ListItemLabel'],
      extraImports: [!!(v.artwork || v.end) && { key: v.artwork ? 'artwork' : 'end', text: `import { ${[v.end && 'ChevronRight', v.artwork && 'Search'].filter(Boolean).join(', ')} } from 'baseui/icon'` }],
      body: [
        line('<ul style={{ padding: 0 }}>'),
        ...(v.heading ? [{ key: 'heading', text: '  <ListHeading heading="Viagens recentes" subHeading="Últimos 7 dias" maxLines={1} />' }] : []),
        line('  <ListItem'),
        ...[
          !!v.artwork && { key: 'artwork', text: '    artwork={({ size }) => <Search size={size} />}' },
          !!v.end && { key: 'end', text: '    endEnhancer={() => <ChevronRight size={20} />}' },
          v.shape !== 'DEFAULT' && { key: 'shape', text: '    shape="ROUND"' },
          !!v.sublist && { key: 'sublist', text: '    sublist' },
        ].filter((l) => !!l),
        line('  >'),
        { key: 'description', text: `    <ListItemLabel${v.sublist ? ' sublist' : v.description ? ' description="Ontem, 18:20"' : ''}>Aeroporto</ListItemLabel>` },
        line('  </ListItem>'),
        line('</ul>'),
      ],
    }),
  props: propTable<ListProps>()([
    { name: 'children', type: 'nó', default: 'obrigatório', description: 'Em geral, um ListItemLabel.' },
    { name: 'artwork', type: 'componente', default: '—', description: 'Ícone no começo.' },
    { name: 'artworkSize', type: 'ARTWORK_SIZES | number', default: '—', description: 'Tamanho do ícone.' },
    { name: 'endEnhancer', type: 'componente', default: '—', description: 'Conteúdo no fim.' },
    { name: 'shape', type: "'DEFAULT' | 'ROUND'", default: "'DEFAULT'", description: 'Cantos.' },
    { name: 'sublist', type: 'boolean', default: 'false', description: 'Linha mais baixa.' },
    { name: 'onClick', type: '(evento) => void', default: '—', description: 'Torna a linha clicável.' },
  ]),
}
export default doc
