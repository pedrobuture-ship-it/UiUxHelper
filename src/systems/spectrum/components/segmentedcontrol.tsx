import { SegmentedControl, SegmentedControlItem, type SegmentedControlProps, Text } from '@react-spectrum/s2'
import ViewGrid from '@react-spectrum/s2/icons/ViewGrid'
import ViewList from '@react-spectrum/s2/icons/ViewList'
import { flag, jsx, line, propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const views = [
  ['lista', 'Lista', 'ViewList', ViewList],
  ['grade', 'Grade', 'ViewGrid', ViewGrid],
] as const

const toProps = (v: Values): Omit<SegmentedControlProps, 'children'> => ({
  isJustified: v.isJustified as boolean,
  isDisabled: v.isDisabled as boolean,
})

const doc: ComponentDoc = {
  controls: [
    choice('content', 'Conteúdo', 'both', [['text', 'Texto'], ['both', 'Ícone e texto'], ['icon', 'Só ícone', 'Precisa de aria-label em cada item.']], { prop: false }),
    bool('isJustified', 'Largura dividida'),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div className={values.isJustified ? 'sp-narrow' : undefined}>
      <SegmentedControl aria-label="Visão" defaultSelectedKey="lista" {...toProps(values)} UNSAFE_style={values.isJustified ? { width: '100%' } : undefined}>
        {views.map(([id, label, , Icon]) => (
          <SegmentedControlItem key={id} id={id} aria-label={values.content === 'icon' ? label : undefined}>
            {values.content !== 'text' ? <Icon /> : null}
            {values.content !== 'icon' ? <Text>{label}</Text> : null}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          SegmentedControl <b>troca o modo de ver</b> o mesmo conteúdo. Sempre há um item escolhido, e a troca é imediata.
        </>
      }
      sections={[
        {
          title: 'Ver, não navegar',
          good: {
            caption: 'Mesmos arquivos, outra visão.',
            node: (
              <SegmentedControl aria-label="Visão" defaultSelectedKey="lista">
                <SegmentedControlItem id="lista">Lista</SegmentedControlItem>
                <SegmentedControlItem id="grade">Grade</SegmentedControlItem>
              </SegmentedControl>
            ),
          },
          bad: {
            caption: 'Ações e páginas diferentes: use botões ou Tabs.',
            node: (
              <SegmentedControl aria-label="Menu" defaultSelectedKey="inicio">
                <SegmentedControlItem id="inicio">Início</SegmentedControlItem>
                <SegmentedControlItem id="sair">Sair</SegmentedControlItem>
              </SegmentedControl>
            ),
          },
        },
      ]}
      tips={['De dois a cinco itens.', 'Se um item tem ícone, todos têm.', 'Só com ícone ou com texto cortado, mostre uma dica com o nome.', 'Para filtrar, use TagGroup.']}
    />
  ),
  code: (v) => {
    const icon = v.content !== 'text'
    return example({
      imports: ['SegmentedControl', 'SegmentedControlItem', ...(v.content === 'both' ? ['Text'] : [])],
      icons: icon ? views.map((x) => x[2]) : [],
      body: jsx(
        'SegmentedControl',
        [line('aria-label="Visão"'), line('defaultSelectedKey="lista"'), flag('isJustified', v.isJustified), flag('isDisabled', v.isDisabled)],
        views.flatMap(([id, label, name]) =>
          v.content === 'text'
            ? [line(`<SegmentedControlItem id="${id}">${label}</SegmentedControlItem>`)]
            : jsx('SegmentedControlItem', [line(`id="${id}"`), v.content === 'icon' && { key: 'content', text: `aria-label="${label}"` }], [line(`<${name} />`, 'content'), ...(v.content === 'both' ? [line(`<Text>${label}</Text>`)] : [])]),
        ),
      ),
    })
  },
  props: propTable<SegmentedControlProps>()([
    { name: 'selectedKey', type: 'Key | null', default: '—', description: 'Item escolhido (controlado).' },
    { name: 'defaultSelectedKey', type: 'Key', default: '—', description: 'Item escolhido no começo.' },
    { name: 'onSelectionChange', type: '(id: Key) => void', default: '—', description: 'Chamado na troca.' },
    { name: 'isJustified', type: 'boolean', default: 'false', description: 'Itens de largura igual.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa o controle.' },
  ]),
}

export default doc
