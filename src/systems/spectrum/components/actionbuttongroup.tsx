import { ActionButton, ActionButtonGroup, type ActionButtonGroupProps, Text } from '@react-spectrum/s2'
import Copy from '@react-spectrum/s2/icons/Copy'
import Cut from '@react-spectrum/s2/icons/Cut'
import Paste from '@react-spectrum/s2/icons/Paste'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, select } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const items = [
  ['Cut', 'Recortar', Cut],
  ['Copy', 'Copiar', Copy],
  ['Paste', 'Colar', Paste],
] as const

const toProps = (v: Values): Omit<ActionButtonGroupProps, 'children'> => ({
  size: v.size as ActionButtonGroupProps['size'],
  density: v.density as ActionButtonGroupProps['density'],
  orientation: v.orientation as ActionButtonGroupProps['orientation'],
  isQuiet: v.isQuiet as boolean,
  isJustified: v.isJustified as boolean,
  isDisabled: v.isDisabled as boolean,
})

const Group = (props: Omit<ActionButtonGroupProps, 'children' | 'aria-label'>) => (
  <ActionButtonGroup aria-label="Edição" {...props}>
    {items.map(([name, label, Icon]) => (
      <ActionButton key={name}>
        <Icon />
        <Text>{label}</Text>
      </ActionButton>
    ))}
  </ActionButtonGroup>
)

const doc: ComponentDoc = {
  controls: [
    select('size', 'Tamanho', 'M', [['XS', 'PP'], ['S', 'P'], ['M', 'M'], ['L', 'G'], ['XL', 'GG']]),
    choice('density', 'Densidade', 'regular', [['regular', 'Normal'], ['compact', 'Compacta', 'Botões unidos, quando não são discretos.']]),
    choice('orientation', 'Direção', 'horizontal', [['horizontal', 'Horizontal'], ['vertical', 'Vertical', 'Quando falta largura.']]),
    bool('isQuiet', 'Discreto'),
    bool('isJustified', 'Largura dividida', false, { hint: 'Os botões dividem a largura em partes iguais.' }),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div className={values.isJustified ? 'sp-narrow' : undefined}>
      <Group {...toProps(values)} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          ActionButtonGroup junta <b>ações relacionadas</b> num bloco, com o mesmo tamanho e estilo. Para escolhas que ficam marcadas, use <b>ToggleButtonGroup</b>.
        </>
      }
      sections={[
        {
          title: 'O que agrupar',
          good: { caption: 'Três ações da mesma família.', node: <Group /> },
          bad: {
            caption: 'Ações sem relação viram um bloco confuso.',
            node: (
              <ActionButtonGroup aria-label="Ações diversas">
                <ActionButton>Copiar</ActionButton>
                <ActionButton>Sair</ActionButton>
                <ActionButton>Comprar</ActionButton>
              </ActionButtonGroup>
            ),
          },
        },
      ]}
      tips={['Dê um aria-label ao grupo.', 'Na vertical compacta, deixe os botões com a mesma largura.', 'Para trocar de visão, use SegmentedControl.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['ActionButton', 'ActionButtonGroup', 'Text'],
      icons: ['Cut', 'Copy', 'Paste'],
      body: jsx(
        'ActionButtonGroup',
        [
          line('aria-label="Edição"'),
          str('size', v.size, 'M'),
          str('density', v.density, 'regular'),
          str('orientation', v.orientation, 'horizontal'),
          flag('isQuiet', v.isQuiet),
          flag('isJustified', v.isJustified),
          flag('isDisabled', v.isDisabled),
        ],
        items.flatMap(([name, label]) => jsx('ActionButton', [], [line(`<${name} />`), line(`<Text>${label}</Text>`)])),
      ),
    }),
  props: propTable<ActionButtonGroupProps>()([
    { name: 'size', type: "'XS' | 'S' | 'M' | 'L' | 'XL'", default: "'M'", description: 'Tamanho dos botões.' },
    { name: 'density', type: "'compact' | 'regular'", default: "'regular'", description: 'Espaço entre os botões.' },
    { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Eixo do grupo.' },
    { name: 'isQuiet', type: 'boolean', default: 'false', description: 'Botões sem fundo em repouso.' },
    { name: 'isJustified', type: 'boolean', default: 'false', description: 'Divide a largura em partes iguais.' },
    { name: 'staticColor', type: "'white' | 'black' | 'auto'", default: '—', description: 'Cor fixa para fundos coloridos.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa o grupo inteiro.' },
  ]),
}

export default doc
