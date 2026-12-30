import { Tab, TabList, TabPanel, TabPanels, Tabs, type TabsProps } from '@carbon/react'
import { useState, type ComponentProps } from 'react'
import { flag, jsx, line, propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const names = ['Resumo', 'Atividade', 'Arquivos']

function Demo({ values }: { values: Values }) {
  const [shown, setShown] = useState(names)
  return (
    <div style={{ width: 420, maxWidth: '100%', textAlign: 'left' }}>
      <Tabs dismissable={values.dismissable as boolean} onTabCloseRequest={(i) => setShown((s) => s.filter((_, n) => n !== i))}>
        <TabList aria-label="Seções" contained={values.contained as boolean} activation={values.activation as 'manual'}>
          {shown.map((n) => (
            <Tab key={n}>{n}</Tab>
          ))}
        </TabList>
        <TabPanels>
          {shown.map((n) => (
            <TabPanel key={n}>Conteúdo de {n.toLowerCase()}.</TabPanel>
          ))}
        </TabPanels>
      </Tabs>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('contained', 'Em caixas', false, { hint: 'Abas preenchidas, para dentro de cartões.' }),
    choice('activation', 'Teclado', 'automatic', [['automatic', 'Seta já abre'], ['manual', 'Enter abre', 'Quando o conteúdo demora a carregar.']]),
    bool('dismissable', 'Podem ser fechadas'),
  ],
  Preview: ({ values }) => <Demo key={String(values.dismissable)} values={values} />,
  Usage: () => <Usage intro="Alterna entre conteúdos relacionados, no mesmo lugar." tips={['Rótulos curtos, uma ou duas palavras.', 'Não use abas para passos em sequência: use ProgressIndicator.', 'Para a mesma informação em outro formato, ContentSwitcher.']} />,
  code: (v) => example({ imports: ['Tab', 'TabList', 'TabPanel', 'TabPanels', 'Tabs'], body: jsx('Tabs', [flag('dismissable', v.dismissable), v.dismissable ? { key: 'dismissable', text: 'onTabCloseRequest={(i) => fechar(i)}' } : false], [line(`<TabList aria-label="Seções"${v.contained ? ' contained' : ''}${v.activation === 'manual' ? ' activation="manual"' : ''}>`, 'contained'), line('  <Tab>Resumo</Tab>'), line('  <Tab>Atividade</Tab>'), line('</TabList>'), line('<TabPanels>'), line('  <TabPanel>Resumo</TabPanel>'), line('  <TabPanel>Atividade</TabPanel>'), line('</TabPanels>')]), setup: v.dismissable ? [{ text: 'const fechar = (indice: number) => console.log(indice)' }] : [] }),
  props: propTable<TabsProps & Pick<ComponentProps<typeof TabList>, 'contained' | 'activation'>>()([
    { name: 'selectedIndex', type: 'number', default: '—', description: 'Aba ativa (em Tabs).' },
    { name: 'onChange', type: '({ selectedIndex }) => void', default: '—', description: 'Ao trocar (em Tabs).' },
    { name: 'dismissable', type: 'boolean', default: 'false', description: 'Botão de fechar (em Tabs).' },
    { name: 'contained', type: 'boolean', default: 'false', description: 'Estilo em caixas (em TabList).' },
    { name: 'activation', type: "'automatic' | 'manual'", default: "'automatic'", description: 'Teclado (em TabList).' },
  ]),
}
export default doc
