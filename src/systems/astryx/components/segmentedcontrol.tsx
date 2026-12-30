import { useState } from 'react'
import { Icon } from '@astryxdesign/core/Icon'
import { SegmentedControl, SegmentedControlItem, type SegmentedControlProps } from '@astryxdesign/core/SegmentedControl'
import { CalendarDays, LayoutGrid, List } from 'lucide-react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lucide, sizes, useStateImport, type Size } from '../kit'

const items = [['lista', 'Lista', List, 'List'], ['grade', 'Grade', LayoutGrid, 'LayoutGrid'], ['agenda', 'Agenda', CalendarDays, 'CalendarDays']] as const

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState('lista')
  return (
    <div style={{ width: values.layout === 'fill' ? '100%' : undefined, maxWidth: 420 }}>
      <SegmentedControl
        label="Visualização"
        value={value}
        onChange={setValue}
        size={values.size as Size}
        layout={values.layout as SegmentedControlProps['layout']}
        isDisabled={values.isDisabled as boolean}
        disabledMessage="Sem itens para mostrar."
      >
        {items.map(([id, label, glyph]) => (
          <SegmentedControlItem key={id} value={id} label={label} icon={values.icon ? <Icon icon={glyph} /> : undefined} isLabelHidden={values.icon === 'only'} />
        ))}
      </SegmentedControl>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('icon', 'Ícones', '', [['', 'Sem'], ['with', 'Com texto'], ['only', 'Só ícone']], { prop: 'icon' }),
    sizes(),
    choice('layout', 'Largura', 'hug', [['hug', 'Justa'], ['fill', 'Preencher']]),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>SegmentedControl escolhe <b>um valor entre poucos</b>, todos à vista: modo de exibição, período, unidade.</>}
      sections={[
        {
          title: 'Entrada, não navegação',
          good: {
            caption: 'Muda como os mesmos dados aparecem.',
            node: (
              <SegmentedControl label="Período" value="mes" onChange={() => {}} size="sm">
                <SegmentedControlItem value="mes" label="Mês" />
                <SegmentedControlItem value="ano" label="Ano" />
              </SegmentedControl>
            ),
          },
          bad: {
            caption: 'Seções diferentes do produto pedem TabList.',
            node: (
              <SegmentedControl label="Seções" value="a" onChange={() => {}} size="sm">
                <SegmentedControlItem value="a" label="Cobrança" />
                <SegmentedControlItem value="b" label="Equipe" />
              </SegmentedControl>
            ),
          },
        },
      ]}
      tips={['De 2 a 5 opções.', 'Só com ícones, o label continua obrigatório: é o nome de cada opção.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['SegmentedControl', 'SegmentedControlItem', ...(v.icon ? ['Icon'] : [])],
      extraImports: [useStateImport, !!v.icon && lucide(...items.map((i) => i[3]))],
      setup: ["const [value, setValue] = useState('lista')", ''],
      body: jsx(
        'SegmentedControl',
        [line('label="Visualização"'), line('value={value}'), line('onChange={setValue}'), str('size', v.size, 'md'), str('layout', v.layout, 'hug'), flag('isDisabled', v.isDisabled), !!v.isDisabled && line('disabledMessage="Sem itens para mostrar."', 'isDisabled')],
        items.map(([id, label, , glyph]) => line(`<SegmentedControlItem value="${id}" label="${label}"${v.icon ? ` icon={<Icon icon={${glyph}} />}` : ''}${v.icon === 'only' ? ' isLabelHidden' : ''} />`, 'icon')),
      ),
    }),
  props: propTable<SegmentedControlProps>()([
    { name: 'label', type: 'string', default: '—', description: 'Nome do grupo, não exibido.' },
    { name: 'value', type: 'string', default: '—', description: 'Opção marcada.' },
    { name: 'onChange', type: '(value: string) => void', default: '—', description: 'Chamado ao escolher, inclusive pelas setas.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'SegmentedControlItem (value, label, icon, isLabelHidden).' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Tamanho.' },
    { name: 'layout', type: "'hug' | 'fill'", default: "'hug'", description: 'Ajustado ao texto ou ocupando a largura.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa o controle.' },
    { name: 'disabledMessage', type: 'string', default: '—', description: 'Explica por que está desativado.' },
  ]),
}

export default doc
