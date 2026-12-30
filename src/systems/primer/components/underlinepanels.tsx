import { Text } from '@primer/react'
import { UnderlinePanels } from '@primer/react/experimental'
import type { ComponentProps } from 'react'
import { jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = ComponentProps<typeof UnderlinePanels>

const tabs = [
  { value: 'resumo', label: 'Resumo', text: 'Visão geral do pacote.' },
  { value: 'versoes', label: 'Versões', text: 'Tudo o que já foi publicado.' },
  { value: 'deps', label: 'Dependências', text: 'O que o pacote usa.' },
]

const doc: ComponentDoc = {
  controls: [
    choice('activation', 'Ativação pelo teclado', 'automatic', [['automatic', 'Ao focar'], ['manual', 'Com Enter']], { prop: 'activationMode' }),
    bool('counters', 'Contadores', false, { prop: 'counter' }),
  ],
  Preview: ({ values }) => (
    <div style={{ width: 'min(420px, 100%)' }}>
      <UnderlinePanels aria-label="Pacote" activationMode={values.activation as Props['activationMode']}>
        {tabs.map((tab, i) => (
          <UnderlinePanels.Tab key={tab.value} value={tab.value} counter={values.counters && i ? i * 7 : undefined}>{tab.label}</UnderlinePanels.Tab>
        ))}
        {tabs.map((tab) => (
          <UnderlinePanels.Panel key={tab.value} value={tab.value}>
            <div style={{ padding: 16 }}><Text>{tab.text}</Text></div>
          </UnderlinePanels.Panel>
        ))}
      </UnderlinePanels>
    </div>
  ),
  Usage: () => <Usage intro="Abas que trocam um painel na própria página, sem mudar de endereço." tips={['Experimental: importe de @primer/react/experimental.', 'Se cada aba é uma página, use UnderlineNav.']} />,
  code: (v) =>
    example({
      from: '@primer/react/experimental',
      imports: ['UnderlinePanels'],
      body: jsx('UnderlinePanels', [{ text: 'aria-label="Pacote"' }, str('activation', v.activation, 'automatic', 'activationMode')], [
        line(`<UnderlinePanels.Tab value="resumo">Resumo</UnderlinePanels.Tab>`),
        line(`<UnderlinePanels.Tab value="versoes"${v.counters ? ' counter={7}' : ''}>Versões</UnderlinePanels.Tab>`, 'counters'),
        line('<UnderlinePanels.Panel value="resumo">Visão geral.</UnderlinePanels.Panel>'),
        line('<UnderlinePanels.Panel value="versoes">Histórico.</UnderlinePanels.Panel>'),
      ]),
    }),
  props: propTable<Props>()([
    { name: 'aria-label', type: 'string', default: '—', description: 'Nome do conjunto de abas.' },
    { name: 'activationMode', type: "'automatic' | 'manual'", default: "'automatic'", description: 'Troca ao focar ou com Enter.' },
    { name: 'loadingCounters', type: 'boolean', default: 'false', description: 'Contadores carregando.' },
  ]),
}
export default doc
