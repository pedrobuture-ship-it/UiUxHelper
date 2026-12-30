import { UnderlineNav } from '@primer/react'
import { CodeIcon, GitPullRequestIcon, IssueOpenedIcon, PlayIcon } from '@primer/octicons-react'
import { useState, type ComponentProps } from 'react'
import { jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = ComponentProps<typeof UnderlineNav>

const tabs = [
  { label: 'Code', icon: CodeIcon, count: undefined },
  { label: 'Issues', icon: IssueOpenedIcon, count: 12 },
  { label: 'Pull requests', icon: GitPullRequestIcon, count: 3 },
  { label: 'Actions', icon: PlayIcon, count: undefined },
]

function Demo({ values }: { values: Values }) {
  const [current, setCurrent] = useState('Code')
  return (
    <div style={{ width: '100%', minWidth: 0 }}>
      <UnderlineNav aria-label="Repositório" variant={values.variant as Props['variant']}>
        {tabs.map((tab) => (
          <UnderlineNav.Item
            key={tab.label}
            href="#/primer/underlinenav"
            aria-current={current === tab.label ? 'page' : undefined}
            onSelect={(e) => (e.preventDefault(), setCurrent(tab.label))}
            leadingVisual={values.icons ? <tab.icon /> : undefined}
            counter={values.counters ? tab.count : undefined}
          >
            {tab.label}
          </UnderlineNav.Item>
        ))}
      </UnderlineNav>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('icons', 'Ícones', true, { prop: 'leadingVisual' }),
    bool('counters', 'Contadores', true, { prop: 'counter' }),
    choice('variant', 'Recuo', 'inset', [['inset', 'Com margem'], ['flush', 'Rente']]),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="Abas sublinhadas para navegar entre seções de uma página; o que não cabe vai para um menu." tips={['Cada item leva a um endereço.', 'Para trocar só um painel sem mudar de página, use UnderlinePanels.', 'Diminua a janela para ver o menu de excesso.']} />,
  code: (v) =>
    example({
      imports: ['UnderlineNav'],
      extraImports: [!!v.icons && { key: 'icons', text: "import { CodeIcon } from '@primer/octicons-react'" }],
      body: jsx('UnderlineNav', [{ text: 'aria-label="Repositório"' }, str('variant', v.variant, 'inset')], [
        line(`<UnderlineNav.Item href="/code" aria-current="page"${v.icons ? ' leadingVisual={<CodeIcon />}' : ''}>Code</UnderlineNav.Item>`, 'icons'),
        line(`<UnderlineNav.Item href="/issues"${v.counters ? ' counter={12}' : ''}>Issues</UnderlineNav.Item>`, 'counters'),
      ]),
    }),
  props: propTable<Props & ComponentProps<typeof UnderlineNav.Item>>()([
    { name: 'aria-label', type: 'string', default: 'obrigatório', description: 'Nome da navegação.' },
    { name: 'variant', type: "'inset' | 'flush'", default: "'inset'", description: 'Margem lateral.' },
    { name: 'aria-current', type: "'page' | false", default: 'false', description: 'Aba atual (em Item).' },
    { name: 'leadingVisual', type: 'elemento', default: '—', description: 'Ícone (em Item).' },
    { name: 'counter', type: 'number | string', default: '—', description: 'Contagem (em Item).' },
    { name: 'loadingCounters', type: 'boolean', default: 'false', description: 'Contadores ainda carregando.' },
  ]),
}
export default doc
