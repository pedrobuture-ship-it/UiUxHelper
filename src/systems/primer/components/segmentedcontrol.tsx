import { SegmentedControl } from '@primer/react'
import { CodeIcon, EyeIcon, PeopleIcon } from '@primer/octicons-react'
import { useState, type ComponentProps } from 'react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons } from '../kit'

type Props = ComponentProps<typeof SegmentedControl>

const items = [
  { label: 'Prévia', icon: EyeIcon, name: 'EyeIcon' },
  { label: 'Código', icon: CodeIcon, name: 'CodeIcon' },
  { label: 'Autoria', icon: PeopleIcon, name: 'PeopleIcon' },
]

function Demo({ values }: { values: Values }) {
  const [index, setIndex] = useState(0)
  return (
    <SegmentedControl aria-label="Visão do arquivo" size={values.size as Props['size']} fullWidth={values.fullWidth as boolean} onChange={setIndex}>
      {items.map((item, i) =>
        values.content === 'icons' ? (
          <SegmentedControl.IconButton key={item.label} icon={item.icon} aria-label={item.label} selected={index === i} />
        ) : (
          <SegmentedControl.Button key={item.label} selected={index === i} leadingVisual={values.content === 'both' ? item.icon : undefined}>
            {item.label}
          </SegmentedControl.Button>
        ),
      )}
    </SegmentedControl>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('content', 'Conteúdo', 'text', [['text', 'Texto'], ['both', 'Ícone e texto'], ['icons', 'Só ícone']], { prop: false }),
    choice('size', 'Tamanho', 'medium', [['small', 'P'], ['medium', 'M']]),
    bool('fullWidth', 'Largura total'),
  ],
  Preview: ({ values }) => (
    <div style={{ width: values.fullWidth ? 'min(360px, 100%)' : undefined }}>
      <Demo values={values} />
    </div>
  ),
  Usage: () => <Usage intro="Troca entre poucas visões do mesmo conteúdo, com a escolhida sempre marcada." tips={['De duas a cinco opções, com textos curtos.', 'Para páginas diferentes, use UnderlineNav.', 'Não é um campo de formulário: a troca vale na hora.']} />,
  code: (v) => {
    const only = v.content === 'icons'
    return example({
      imports: ['SegmentedControl'],
      extraImports: [icons('content', v.content !== 'text', 'CodeIcon', 'EyeIcon')],
      body: jsx('SegmentedControl', [{ text: 'aria-label="Visão do arquivo"' }, str('size', v.size, 'medium'), flag('fullWidth', v.fullWidth)], items.slice(0, 2).map((item, i) =>
        line(
          only
            ? `<SegmentedControl.IconButton icon={${item.name}} aria-label="${item.label}"${i ? '' : ' selected'} />`
            : `<SegmentedControl.Button${i ? '' : ' selected'}${v.content === 'both' ? ` leadingVisual={${item.name}}` : ''}>${item.label}</SegmentedControl.Button>`,
          'content',
        ),
      )),
    })
  },
  props: propTable<Props>()([
    { name: 'aria-label', type: 'string', default: '—', description: 'Nome do conjunto.' },
    { name: 'onChange', type: '(índice: number) => void', default: '—', description: 'Ao escolher.' },
    { name: 'size', type: "'small' | 'medium'", default: "'medium'", description: 'Altura.' },
    { name: 'fullWidth', type: 'boolean | responsivo', default: 'false', description: 'Ocupa a largura.' },
    { name: 'variant', type: "'default' | { narrow: 'hideLabels' | 'dropdown' }", default: "'default'", description: 'Adaptação em telas estreitas.' },
  ]),
}
export default doc
