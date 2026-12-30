import { useState } from 'react'
import { ToggleGroup, ToggleGroupItem, type ToggleGroupProps } from '@patternfly/react-core'
import { ListIcon, ThIcon, TopologyIcon } from '@patternfly/react-icons'
import { flag, jsx, line, propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons, useStateImport } from '../kit'

const items = [
  { id: 'list', text: 'Lista', icon: <ListIcon /> },
  { id: 'cards', text: 'Cartões', icon: <ThIcon /> },
  { id: 'graph', text: 'Topologia', icon: <TopologyIcon /> },
]

function Demo({ values }: { values: Values }) {
  const [selected, setSelected] = useState(['list'])
  const multi = values.mode === 'multi'
  return (
    <ToggleGroup aria-label="Modo de exibição" isCompact={values.isCompact as boolean} isFill={values.isFill as boolean} areAllGroupsDisabled={values.areAllGroupsDisabled as boolean}>
      {items.map((i) => (
        <ToggleGroupItem
          key={i.id}
          text={values.content === 'icon' ? undefined : i.text}
          icon={values.content === 'text' ? undefined : i.icon}
          aria-label={values.content === 'icon' ? i.text : undefined}
          isSelected={selected.includes(i.id)}
          onChange={(_, on) => setSelected(multi ? (on ? [...selected, i.id] : selected.filter((s) => s !== i.id)) : [i.id])}
        />
      ))}
    </ToggleGroup>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('mode', 'Seleção', 'single', [['single', 'Única', 'Alternar entre visões ou filtrar por um valor.'], ['multi', 'Várias', 'Filtrar por vários atributos.']], { prop: false }),
    choice('content', 'Conteúdo', 'text', [['text', 'Texto'], ['icon', 'Ícone', 'Exige aria-label.'], ['both', 'Os dois']], { prop: 'text / icon' }),
    bool('isCompact', 'Compacto'),
    bool('isFill', 'Preencher a largura'),
    bool('areAllGroupsDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div style={{ width: values.isFill ? 'min(420px, 100%)' : 'auto' }}>
      <Demo key={String(values.mode)} values={values} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Toggle group mostra <b>poucas opções lado a lado</b>, para alternar de visão ou de modo. Também serve para
          filtrar quando há espaço.
        </>
      }
      sections={[
        {
          title: 'Quantidade',
          good: { caption: 'Duas ou três visões.', node: <Demo values={{ mode: 'single', content: 'text' }} /> },
          bad: { caption: 'Muitas opções pedem um Select.', node: <span>Jan · Fev · Mar · Abr · Mai · Jun · Jul · Ago · Set · Out · Nov · Dez</span> },
        },
      ]}
      tips={['Para ligar e desligar um único ajuste, use Switch.', 'Para partes de um mesmo assunto, com conteúdo próprio, use Tabs.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['ToggleGroup', 'ToggleGroupItem'],
      extraImports: [useStateImport, icons(v.content !== 'text' && 'ListIcon')],
      body: jsx(
        'ToggleGroup',
        [{ text: 'aria-label="Modo de exibição"' }, flag('isCompact', v.isCompact), flag('isFill', v.isFill), flag('areAllGroupsDisabled', v.areAllGroupsDisabled)],
        [
          line(`<ToggleGroupItem${v.content !== 'icon' ? ' text="Lista"' : ' aria-label="Lista"'}${v.content !== 'text' ? ' icon={<ListIcon />}' : ''}`, 'content'),
          line(v.mode === 'multi' ? "  isSelected={selected.includes('list')} onChange={(_, on) => setSelected(on ? [...selected, 'list'] : selected.filter((s) => s !== 'list'))} />" : "  isSelected={selected === 'list'} onChange={() => setSelected('list')} />", 'mode'),
        ],
      ),
      setup: [line(v.mode === 'multi' ? "const [selected, setSelected] = useState(['list'])" : "const [selected, setSelected] = useState('list')", 'mode'), line('')],
    }),
  props: propTable<ToggleGroupProps>()([
    { name: 'aria-label', type: 'string', default: '—', description: 'Nome do grupo.' },
    { name: 'isCompact', type: 'boolean', default: 'false', description: 'Versão menor.' },
    { name: 'isFill', type: 'boolean', default: 'false', description: 'Estica os itens.' },
    { name: 'areAllGroupsDisabled', type: 'boolean', default: 'false', description: 'Desativa todos.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'ToggleGroupItem (text, icon, isSelected, onChange).' },
  ]),
}

export default doc
