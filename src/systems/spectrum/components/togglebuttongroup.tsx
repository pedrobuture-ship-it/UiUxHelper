import { ToggleButton, ToggleButtonGroup, type ToggleButtonGroupProps } from '@react-spectrum/s2'
import TextBold from '@react-spectrum/s2/icons/TextBold'
import TextItalic from '@react-spectrum/s2/icons/TextItalic'
import TextUnderline from '@react-spectrum/s2/icons/TextUnderline'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, select } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const items = [
  ['bold', 'Negrito', 'TextBold', TextBold],
  ['italic', 'Itálico', 'TextItalic', TextItalic],
  ['underline', 'Sublinhado', 'TextUnderline', TextUnderline],
] as const

const toProps = (v: Values): Omit<ToggleButtonGroupProps, 'children'> => ({
  selectionMode: v.selectionMode as 'single' | 'multiple',
  size: v.size as ToggleButtonGroupProps['size'],
  density: v.density as ToggleButtonGroupProps['density'],
  orientation: v.orientation as ToggleButtonGroupProps['orientation'],
  isQuiet: v.isQuiet as boolean,
  isEmphasized: v.isEmphasized as boolean,
  isDisabled: v.isDisabled as boolean,
})

const Group = (props: Omit<ToggleButtonGroupProps, 'children' | 'aria-label'>) => (
  <ToggleButtonGroup aria-label="Estilo do texto" defaultSelectedKeys={['bold']} {...props}>
    {items.map(([id, label, , Icon]) => (
      <ToggleButton key={id} id={id} aria-label={label}>
        <Icon />
      </ToggleButton>
    ))}
  </ToggleButtonGroup>
)

const doc: ComponentDoc = {
  controls: [
    choice('selectionMode', 'Seleção', 'multiple', [['single', 'Uma'], ['multiple', 'Várias']]),
    select('size', 'Tamanho', 'M', [['XS', 'PP'], ['S', 'P'], ['M', 'M'], ['L', 'G'], ['XL', 'GG']]),
    choice('density', 'Densidade', 'regular', [['regular', 'Normal'], ['compact', 'Compacta']]),
    choice('orientation', 'Direção', 'horizontal', [['horizontal', 'Horizontal'], ['vertical', 'Vertical']]),
    bool('isEmphasized', 'Com ênfase', false, { hint: 'Selecionados em azul.' }),
    bool('isQuiet', 'Discreto'),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Group key={String(values.selectionMode)} {...toProps(values)} />,
  Usage: () => (
    <Usage
      intro={
        <>
          ToggleButtonGroup reúne opções que <b>ficam marcadas</b>: uma ou várias de cada vez, como os estilos de um texto.
        </>
      }
      sections={[
        {
          title: 'Grupo ou SegmentedControl',
          good: { caption: 'Várias ligadas ao mesmo tempo: é um grupo de alternância.', node: <Group selectionMode="multiple" defaultSelectedKeys={['bold', 'italic']} /> },
          bad: {
            caption: 'Trocar de visão pede SegmentedControl, que sempre tem uma escolhida.',
            node: (
              <ToggleButtonGroup aria-label="Visão" selectionMode="multiple" defaultSelectedKeys={['lista', 'grade']}>
                <ToggleButton id="lista">Lista</ToggleButton>
                <ToggleButton id="grade">Grade</ToggleButton>
              </ToggleButtonGroup>
            ),
          },
        },
      ]}
      tips={['Dê um aria-label ao grupo e a cada botão sem texto.', 'Use disallowEmptySelection quando uma opção precisa estar sempre marcada.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['ToggleButton', 'ToggleButtonGroup'],
      icons: items.map((i) => i[2]),
      body: jsx(
        'ToggleButtonGroup',
        [
          line('aria-label="Estilo do texto"'),
          line("defaultSelectedKeys={['bold']}"),
          str('selectionMode', v.selectionMode, 'single'),
          str('size', v.size, 'M'),
          str('density', v.density, 'regular'),
          str('orientation', v.orientation, 'horizontal'),
          flag('isEmphasized', v.isEmphasized),
          flag('isQuiet', v.isQuiet),
          flag('isDisabled', v.isDisabled),
        ],
        items.flatMap(([id, label, name]) => jsx('ToggleButton', [line(`id="${id}"`), line(`aria-label="${label}"`)], [line(`<${name} />`)])),
      ),
    }),
  props: propTable<ToggleButtonGroupProps>()([
    { name: 'selectionMode', type: "'single' | 'multiple'", default: "'single'", description: 'Quantas opções podem ficar marcadas.' },
    { name: 'selectedKeys', type: 'Iterable<Key>', default: '—', description: 'Marcadas, quando controlado.' },
    { name: 'defaultSelectedKeys', type: 'Iterable<Key>', default: '—', description: 'Marcadas no começo.' },
    { name: 'onSelectionChange', type: '(keys: Set<Key>) => void', default: '—', description: 'Chamado a cada mudança.' },
    { name: 'disallowEmptySelection', type: 'boolean', default: 'false', description: 'Impede desmarcar todas.' },
    { name: 'isEmphasized', type: 'boolean', default: 'false', description: 'Selecionados em azul.' },
    { name: 'density', type: "'compact' | 'regular'", default: "'regular'", description: 'Espaço entre os botões.' },
    { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Eixo do grupo.' },
    { name: 'size', type: "'XS' | 'S' | 'M' | 'L' | 'XL'", default: "'M'", description: 'Tamanho dos botões.' },
    { name: 'isQuiet', type: 'boolean', default: 'false', description: 'Sem fundo em repouso.' },
  ]),
}

export default doc
