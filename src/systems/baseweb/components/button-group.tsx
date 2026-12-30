import { useState } from 'react'
import { Button } from 'baseui/button'
import { ButtonGroup, type ButtonGroupProps } from 'baseui/button-group'
import { flag, line, propTable } from '../../code'
import { bool, choice, select } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, from } from '../kit'

const days = ['Hoje', 'Semana', 'Mês']

function Demo({ values }: { values: Values }) {
  const [selected, setSelected] = useState<number[]>([0])
  const mode = values.mode === 'none' ? undefined : (values.mode as ButtonGroupProps['mode'])
  return (
    <ButtonGroup
      mode={mode}
      selected={mode === 'radio' ? (selected[0] ?? 0) : mode ? selected : undefined}
      onClick={(_, i) => setSelected(mode === 'checkbox' ? (selected.includes(i) ? selected.filter((x) => x !== i) : [...selected, i]) : [i])}
      kind={values.kind as ButtonGroupProps['kind']}
      size={values.size as ButtonGroupProps['size']}
      shape={values.shape as ButtonGroupProps['shape']}
      disabled={values.disabled as boolean}
    >
      {days.map((d) => (
        <Button key={d}>{d}</Button>
      ))}
    </ButtonGroup>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('mode', 'Seleção', 'radio', [['none', 'Nenhuma', 'Só ações lado a lado.'], ['radio', 'Uma', 'Um item fica marcado.'], ['checkbox', 'Várias']]),
    select('kind', 'Tipo', 'secondary', ['primary', 'secondary', 'tertiary', 'outline']),
    choice('size', 'Tamanho', 'default', [['compact', 'P'], ['default', 'M'], ['large', 'G']]),
    choice('shape', 'Forma', 'default', [['default', 'Padrão'], ['pill', 'Pílula']]),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo key={String(values.mode)} values={values} />,
  Usage: () => (
    <Usage
      intro="Grupo de botões reúne ações ou opções relacionadas numa linha."
      tips={['Poucos itens e textos curtos; muitos itens pedem um Select.', 'Para alternar a visão do mesmo conteúdo, veja o Segmented control.']}
    />
  ),
  code: (v) => {
    const mode = v.mode !== 'none'
    return example({
      from: 'button-group',
      imports: ['ButtonGroup'],
      extraImports: [from('button', 'Button'), mode && { key: 'mode', text: "import { useState } from 'react'" }],
      setup: mode
        ? [{ key: 'mode', text: v.mode === 'radio' ? 'const [selected, setSelected] = useState(0)' : 'const [selected, setSelected] = useState<number[]>([])' }]
        : [],
      body: [
        line('<ButtonGroup'),
        ...[
          mode && { key: 'mode', text: `mode="${v.mode}"` },
          mode && { key: 'mode', text: 'selected={selected}' },
          mode && { key: 'mode', text: v.mode === 'radio' ? 'onClick={(_, i) => setSelected(i)}' : 'onClick={(_, i) => setSelected(selected.includes(i) ? selected.filter((x) => x !== i) : [...selected, i])}' },
          v.kind !== 'secondary' && { key: 'kind', text: `kind="${v.kind}"` },
          v.size !== 'default' && { key: 'size', text: `size="${v.size}"` },
          v.shape !== 'default' && { key: 'shape', text: `shape="${v.shape}"` },
          flag('disabled', v.disabled),
        ]
          .filter((a) => !!a)
          .map((a) => ({ ...a, text: `  ${a.text}` })),
        line('>'),
        ...days.map((d) => line(`  <Button>${d}</Button>`)),
        line('</ButtonGroup>'),
      ],
    })
  },
  props: propTable<ButtonGroupProps>()([
    { name: 'mode', type: "'radio' | 'checkbox'", default: '—', description: 'Faz o grupo marcar itens.' },
    { name: 'selected', type: 'number | number[]', default: '—', description: 'Índices marcados.' },
    { name: 'onClick', type: '(evento, índice) => void', default: '—', description: 'Clique em um item.' },
    { name: 'kind', type: 'KIND', default: "'secondary'", description: 'Peso dos botões.' },
    { name: 'size', type: 'SIZE', default: "'default'", description: 'Altura.' },
    { name: 'shape', type: 'SHAPE', default: "'default'", description: 'Cantos.' },
    { name: 'wrap', type: 'boolean', default: 'false', description: 'Quebra linha quando não cabe.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa todos.' },
  ]),
}
export default doc
