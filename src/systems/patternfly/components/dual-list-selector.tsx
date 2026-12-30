import { useState } from 'react'
import { DualListSelector, DualListSelectorControl, DualListSelectorControlsWrapper, DualListSelectorList, DualListSelectorListItem, DualListSelectorPane, SearchInput, type DualListSelectorProps } from '@patternfly/react-core'
import { AngleDoubleLeftIcon, AngleDoubleRightIcon, AngleLeftIcon, AngleRightIcon } from '@patternfly/react-icons'
import { line, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons, useStateImport } from '../kit'

const all = ['Leitura', 'Escrita', 'Excluir', 'Publicar', 'Administrar']

function Demo({ values }: { values: Values }) {
  const [chosen, setChosen] = useState<string[]>(['Leitura'])
  const [selected, setSelected] = useState<string[]>([])
  const [filter, setFilter] = useState('')
  const available = all.filter((o) => !chosen.includes(o))
  const move = (items: string[], add: boolean) => {
    setChosen(add ? [...chosen, ...items] : chosen.filter((c) => !items.includes(c)))
    setSelected([])
  }
  const list = (items: string[], label: string) => (
    <DualListSelectorList aria-label={label}>
      {items.map((o) => (
        <DualListSelectorListItem key={o} id={`pf-dual-${o}`} isSelected={selected.includes(o)} isDisabled={values.isDisabled as boolean} onOptionSelect={() => setSelected(selected.includes(o) ? selected.filter((s) => s !== o) : [...selected, o])}>
          {o}
        </DualListSelectorListItem>
      ))}
    </DualListSelectorList>
  )
  const search = (
    <SearchInput aria-label="Filtrar disponíveis" value={filter} onChange={(_, v) => setFilter(v)} onClear={() => setFilter('')} />
  )
  const off = values.isDisabled as boolean
  const picked = (from: string[]) => from.filter((o) => selected.includes(o))
  return (
    <DualListSelector>
      <DualListSelectorPane title="Disponíveis" status={values.status ? `${picked(available).length} de ${available.length} marcadas` : undefined} searchInput={values.search ? search : undefined} isDisabled={off}>
        {list(available.filter((o) => o.toLowerCase().includes(filter.toLowerCase())), 'Permissões disponíveis')}
      </DualListSelectorPane>
      <DualListSelectorControlsWrapper aria-label="Mover entre as listas">
        <DualListSelectorControl icon={<AngleRightIcon />} aria-label="Adicionar marcadas" isDisabled={off || !picked(available).length} onClick={() => move(picked(available), true)} />
        <DualListSelectorControl icon={<AngleDoubleRightIcon />} aria-label="Adicionar todas" isDisabled={off || !available.length} onClick={() => move(available, true)} />
        <DualListSelectorControl icon={<AngleDoubleLeftIcon />} aria-label="Remover todas" isDisabled={off || !chosen.length} onClick={() => move(chosen, false)} />
        <DualListSelectorControl icon={<AngleLeftIcon />} aria-label="Remover marcadas" isDisabled={off || !picked(chosen).length} onClick={() => move(picked(chosen), false)} />
      </DualListSelectorControlsWrapper>
      <DualListSelectorPane title="Escolhidas" status={values.status ? `${picked(chosen).length} de ${chosen.length} marcadas` : undefined} isChosen isDisabled={off}>
        {list(chosen, 'Permissões escolhidas')}
      </DualListSelectorPane>
    </DualListSelector>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('search', 'Busca', true, { prop: 'searchInput' }),
    bool('status', 'Contagem', true, { prop: 'status' }),
    bool('isDisabled', 'Desativado', false),
  ],
  Preview: ({ values }) => (
    <div className="ptf-full ptf-scroll">
      <Demo values={values} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Dual list selector mostra <b>o disponível e o escolhido</b> lado a lado, para montar um conjunto a partir de
          uma lista grande.
        </>
      }
      sections={[
        {
          title: 'Quando vale',
          good: { caption: 'Muitos itens e é preciso revisar o que foi escolhido.', node: <Demo values={{ status: true }} /> },
          bad: { caption: 'Duas ou três opções: caixas de seleção bastam.', node: <div className="stack"><label><input type="checkbox" /> Leitura</label><label><input type="checkbox" /> Escrita</label></div> },
        },
      ]}
      tips={['Cada botão de seta precisa de aria-label.', 'Para hierarquias, o componente aceita árvore (isTree).']}
    />
  ),
  code: (v) =>
    example({
      imports: ['DualListSelector', 'DualListSelectorControl', 'DualListSelectorControlsWrapper', 'DualListSelectorList', 'DualListSelectorListItem', 'DualListSelectorPane', ...(v.search ? ['SearchInput'] : [])],
      extraImports: [useStateImport, icons('AngleRightIcon')],
      setup: [line("const [chosen, setChosen] = useState<string[]>([])"), line('')],
      body: [
        line('<DualListSelector>'),
        line(`  <DualListSelectorPane title="Disponíveis"${v.status ? ' status="0 de 2 marcadas"' : ''}${v.isDisabled ? ' isDisabled' : ''}`, v.isDisabled ? 'isDisabled' : 'status'),
        ...(v.search ? [line('    searchInput={<SearchInput aria-label="Filtrar" />}', 'search')] : []),
        line('  >'),
        line('    <DualListSelectorList>'),
        line("      <DualListSelectorListItem onOptionSelect={() => {}}>Leitura</DualListSelectorListItem>"),
        line('    </DualListSelectorList>'),
        line('  </DualListSelectorPane>'),
        line('  <DualListSelectorControlsWrapper aria-label="Mover entre as listas">'),
        line("    <DualListSelectorControl icon={<AngleRightIcon />} aria-label=\"Adicionar\" onClick={() => setChosen(['Leitura'])} />"),
        line('  </DualListSelectorControlsWrapper>'),
        line('  <DualListSelectorPane title="Escolhidas" isChosen>'),
        line('    <DualListSelectorList>'),
        line('      {chosen.map((c) => <DualListSelectorListItem key={c}>{c}</DualListSelectorListItem>)}'),
        line('    </DualListSelectorList>'),
        line('  </DualListSelectorPane>'),
        line('</DualListSelector>'),
      ],
    }),
  props: propTable<DualListSelectorProps>()([
    { name: 'children', type: 'ReactNode', default: '—', description: 'Dois DualListSelectorPane (title, status, searchInput, isChosen) e o DualListSelectorControlsWrapper.' },
    { name: 'isTree', type: 'boolean', default: 'false', description: 'Itens em árvore.' },
    { name: 'hasAnimations', type: 'boolean', default: 'false', description: 'Anima a árvore.' },
    { name: 'id', type: 'string', default: 'gerado', description: 'Identificador.' },
  ]),
}

export default doc
