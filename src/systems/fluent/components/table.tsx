import { Avatar, Table, TableBody, TableCell, TableCellLayout, TableHeader, TableHeaderCell, TableRow, type TableProps } from '@fluentui/react-components'
import { bool, choice, range } from '../../controls'
import { example, jsx, line, propTable, str } from '../../code'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'

const rows = [
  ['Marina Souza', 'Formatação', 'R$ 120'],
  ['Caio Lima', 'Limpeza', 'R$ 90'],
  ['Bia Rocha', 'Rede', 'R$ 250'],
  ['Davi Melo', 'Backup', 'R$ 80'],
]

function Orders({ size, avatars, count }: { size?: TableProps['size']; avatars?: boolean; count: number }) {
  return (
    <Table size={size} aria-label="Ordens de serviço">
      <TableHeader>
        <TableRow>
          <TableHeaderCell>Cliente</TableHeaderCell>
          <TableHeaderCell>Serviço</TableHeaderCell>
          <TableHeaderCell>Valor</TableHeaderCell>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.slice(0, count).map(([name, service, price]) => (
          <TableRow key={name}>
            <TableCell>
              <TableCellLayout media={avatars ? <Avatar name={name} size={24} color="colorful" /> : undefined}>{name}</TableCellLayout>
            </TableCell>
            <TableCell>{service}</TableCell>
            <TableCell>{price}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('size', 'Altura da linha', 'medium', [['extra-small', 'PP'], ['small', 'P'], ['medium', 'M']]),
    bool('avatars', 'Avatares', true, { prop: 'media' }),
    range('count', 'Linhas', 3, [1, 4, 1], { prop: false }),
  ],

  Preview: ({ values }) => (
    <div style={{ width: 'min(460px, 100%)', overflowX: 'auto' }}>
      <Orders size={values.size as TableProps['size']} avatars={values.avatars as boolean} count={Number(values.count)} />
    </div>
  ),

  Usage: () => (
    <Usage
      intro={
        <>
          Organiza dados em <b>linhas e colunas para leitura</b>. Se precisa ordenar, selecionar ou redimensionar,
          use o <b>DataGrid</b>.
        </>
      }
      tips={[
        'Toda coluna tem um título.',
        'Alinhe números de modo que dê para comparar.',
        'Dê um nome acessível à tabela.',
        'Em telas estreitas, permita rolar na horizontal em vez de espremer.',
      ]}
    />
  ),

  code: (v) =>
    example({
      imports: [...(v.avatars ? ['Avatar'] : []), 'Table', 'TableBody', 'TableCell', 'TableCellLayout', 'TableHeader', 'TableHeaderCell', 'TableRow'],
      body: jsx(
        'Table',
        [str('size', v.size, 'medium'), { text: 'aria-label="Ordens de serviço"' }],
        [
          line('<TableHeader>'),
          line('  <TableRow>'),
          line('    <TableHeaderCell>Cliente</TableHeaderCell>'),
          line('    <TableHeaderCell>Serviço</TableHeaderCell>'),
          line('  </TableRow>'),
          line('</TableHeader>'),
          line('<TableBody>'),
          ...rows.slice(0, Number(v.count)).flatMap(([name, service]) => [
            line('  <TableRow>', 'count'),
            line(`    <TableCell><TableCellLayout${v.avatars ? ` media={<Avatar name="${name}" size={24} />}` : ''}>${name}</TableCellLayout></TableCell>`, v.avatars ? 'avatars' : 'count'),
            line(`    <TableCell>${service}</TableCell>`, 'count'),
            line('  </TableRow>', 'count'),
          ]),
          line('</TableBody>'),
        ],
      ),
    }),

  props: propTable<TableProps>()([
    { name: 'size', type: "'extra-small' | 'small' | 'medium'", default: "'medium'", description: 'Altura das linhas.' },
    { name: 'sortable', type: 'boolean', default: 'false', description: 'Cabeçalhos clicáveis para ordenar.' },
    { name: 'noNativeElements', type: 'boolean', default: 'false', description: 'Usa div com papéis ARIA no lugar de table.' },
  ]),
}

export default doc
