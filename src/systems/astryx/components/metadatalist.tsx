import { MetadataList, MetadataListItem, type MetadataListProps } from '@astryxdesign/core/MetadataList'
import { flag, jsx, line, num, propTable, str } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const data = [
  ['Situação', 'Pago'],
  ['Cliente', 'Ana Prado'],
  ['Total', 'R$ 189,90'],
  ['Envio', 'Transportadora'],
  ['Criado em', '12 de março'],
] as const

const doc: ComponentDoc = {
  controls: [
    choice('orientation', 'Direção', 'vertical', [['vertical', 'Em coluna'], ['horizontal', 'Em linha']]),
    choice('columns', 'Colunas', 'single', [['single', 'Uma'], ['multi', 'Várias']]),
    choice('position', 'Rótulo', 'start', [['start', 'Ao lado'], ['top', 'Em cima']], { prop: 'label.position' }),
    range('maxNumOfItems', 'Itens antes de recolher', 0, [0, 4, 1], { hint: '0 = todos.' }),
    bool('title', 'Título', true),
  ],
  Preview: ({ values }) => (
    <div className="ax-wide">
      <MetadataList
        key={`${values.maxNumOfItems}`}
        title={values.title ? 'Pedido 1041' : undefined}
        orientation={values.orientation as MetadataListProps['orientation']}
        columns={values.columns as 'single'}
        label={{ position: values.position as 'start' | 'top' }}
        maxNumOfItems={Number(values.maxNumOfItems) || undefined}
      >
        {data.map(([label, value]) => (
          <MetadataListItem key={label} label={label}>
            {value}
          </MetadataListItem>
        ))}
      </MetadataList>
    </div>
  ),
  Usage: () => (
    <Usage
      intro={<>MetadataList mostra <b>pares de nome e valor</b> sobre um objeto: painel de detalhes, resumo de ajustes.</>}
      sections={[
        {
          title: 'Ler, não preencher',
          good: { caption: 'Dados de um pedido.', node: <MetadataList><MetadataListItem label="Peso">2 kg</MetadataListItem><MetadataListItem label="Prazo">3 dias</MetadataListItem></MetadataList> },
          bad: { caption: 'Campos para editar são um formulário.', node: <div>Peso: [_____] Prazo: [_____]</div> },
        },
      ]}
      tips={['Valores curtos: rótulo ao lado; longos: em cima.', 'O title não nomeia a lista para o sumário; passe um Heading se precisar.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['MetadataList', 'MetadataListItem'],
      body: jsx(
        'MetadataList',
        [
          flag('title', v.title, 'title="Pedido 1041"'),
          str('orientation', v.orientation, 'vertical'),
          str('columns', v.columns, 'single'),
          v.position === 'top' && line("label={{ position: 'top' }}", 'position'),
          num('maxNumOfItems', v.maxNumOfItems, 0),
        ],
        [line('<MetadataListItem label="Situação">Pago</MetadataListItem>'), line('<MetadataListItem label="Total">R$ 189,90</MetadataListItem>')],
      ),
    }),
  props: propTable<MetadataListProps>()([
    { name: 'children', type: 'ReactNode', default: '—', description: 'MetadataListItem (label e valor).' },
    { name: 'title', type: 'ReactNode', default: '—', description: 'Título.' },
    { name: 'orientation', type: "'vertical' | 'horizontal'", default: "'vertical'", description: 'Fluxo.' },
    { name: 'columns', type: "'single' | 'multi' | número", default: "'single'", description: 'Colunas.' },
    { name: 'label', type: '{ position?, width? }', default: 'depende do leiaute', description: 'Rótulos.' },
    { name: 'maxNumOfItems', type: 'number', default: '—', description: 'Recolhe o resto (só em coluna).' },
  ]),
}

export default doc
