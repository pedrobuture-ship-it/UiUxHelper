import { DismissibleTag, SelectableTag, Tag, type TagProps } from '@carbon/react'
import { useState } from 'react'
import { jsx, propTable, str, text } from '../../code'
import { choice, txt, variant } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const colors = ['gray', 'blue', 'green', 'red', 'purple', 'cyan', 'teal', 'magenta', 'cool-gray', 'warm-gray', 'high-contrast', 'outline']

type Props = TagProps<'div'>

function Demo({ values }: { values: Values }) {
  const [shown, setShown] = useState(true)
  const [selected, setSelected] = useState(false)
  const common = { size: values.size as 'sm' | 'md' | 'lg' }
  const label = String(values.label)
  if (values.behavior === 'dismissible')
    return shown ? <DismissibleTag {...common} type={values.type as 'blue'} text={label} onClose={() => setShown(false)} dismissTooltipLabel="Remover" /> : <button type="button" onClick={() => setShown(true)}>Mostrar de novo</button>
  if (values.behavior === 'selectable') return <SelectableTag {...common} text={label} selected={selected} onChange={setSelected} />
  return <Tag {...common} type={values.type as Props['type']}>{label}</Tag>
}

const doc: ComponentDoc = {
  controls: [
    choice('behavior', 'Comportamento', 'read', [
      ['read', 'Só leitura', 'Informa uma categoria.'],
      ['dismissible', 'Removível', 'Um filtro aplicado que se pode tirar.'],
      ['selectable', 'Selecionável', 'Liga e desliga um filtro.'],
    ], { prop: false }),
    variant('type', 'Cor', 'blue', Object.fromEntries(colors.map((c) => [c, ''])), { hint: 'A cor agrupa categorias; o texto precisa dizer o significado.' }),
    txt('label', 'Texto', 'Infraestrutura', { prop: 'children' }),
    choice('size', 'Tamanho', 'md', ['sm', 'md', 'lg']),
  ],
  Preview: ({ values }) => <Demo key={String(values.behavior)} values={values} />,
  Sample: ({ option }) => <Tag type={option as Props['type']} size="sm">Tag</Tag>,
  Usage: () => (
    <Usage
      intro="Rótulo curto para categorizar ou filtrar. Não é botão de ação."
      sections={[
        {
          title: 'Cor e texto',
          good: { caption: 'O texto diz o estado; a cor reforça.', node: <div><Tag type="green">Pago</Tag><Tag type="red">Atrasado</Tag></div> },
          bad: { caption: 'Só a cor, sem significado escrito.', node: <div><Tag type="green">A</Tag><Tag type="red">B</Tag></div> },
        },
      ]}
      tips={['No tipo selecionável a cor é fixa.']}
    />
  ),
  code: (v) => {
    const name = v.behavior === 'dismissible' ? 'DismissibleTag' : v.behavior === 'selectable' ? 'SelectableTag' : 'Tag'
    return example({
      imports: [name],
      body:
        name === 'Tag'
          ? jsx('Tag', [str('type', v.type), str('size', v.size, 'md')], [text('label', v.label)])
          : jsx(name, [str('text', v.label, undefined, 'text'), name === 'DismissibleTag' && str('type', v.type), str('size', v.size, 'md'), name === 'DismissibleTag' && { key: 'behavior', text: 'onClose={remover}' }]),
      setup: name === 'DismissibleTag' ? [{ text: 'const remover = () => {}' }] : [],
    })
  },
  props: propTable<Props>()([
    { name: 'type', type: colors.map((c) => `'${c}'`).join(' | '), default: "'gray'", description: 'Cor.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Altura.' },
    { name: 'renderIcon', type: 'ComponentType', default: '—', description: 'Ícone antes do texto.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa.' },
  ]),
}
export default doc
