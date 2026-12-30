import { useState, type ComponentProps } from 'react'
import { BrTab, BrTabPanel } from '@govbr-ds/react-components'
import { jsx, line, propTable, flag } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type TabProps = ComponentProps<typeof BrTab>

const tabs = [
  ['Dados', 'Nome, nascimento e documentos.'],
  ['Endereço', 'Onde você mora hoje.'],
  ['Contato', 'E-mail e telefone para avisos.'],
  ['Histórico', 'Pedidos anteriores.'],
]

function Demo({ values }: { values: Values }) {
  const [active, setActive] = useState(0)
  const shown = tabs.slice(0, Number(values.count))
  const index = Math.min(active, shown.length - 1)
  return (
    <div style={{ width: '100%', maxWidth: 440, textAlign: 'left' }}>
      <BrTab items={shown.map(([name]) => name)} activeIndex={index} onChange={setActive} dense={values.dense as boolean}>
        {shown.map(([name, text], i) => (
          <BrTabPanel key={name} index={i} activeIndex={index}>
            <p>{text}</p>
          </BrTabPanel>
        ))}
      </BrTab>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [range('count', 'Abas', 3, [2, 4, 1], { prop: 'items' }), bool('dense', 'Variante "dense"', false, { prop: 'dense' })],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Abas alternam entre <b>partes do mesmo assunto</b>, sem sair da página.
        </>
      }
      sections={[
        {
          title: 'Conteúdo',
          good: {
            caption: 'Assuntos paralelos, em qualquer ordem.',
            node: (
              <BrTab items={['Dados', 'Contato']} activeIndex={0} onChange={() => {}}>
                <p>Dados da pessoa.</p>
              </BrTab>
            ),
          },
          bad: {
            caption: 'Etapas em sequência não são abas: use Step ou Wizard.',
            node: (
              <BrTab items={['1. Dados', '2. Enviar']} activeIndex={0} onChange={() => {}}>
                <p>Preencha primeiro.</p>
              </BrTab>
            ),
          },
        },
      ]}
      tips={['Rótulos de uma ou duas palavras.', 'Não esconda em abas algo que precisa ser comparado lado a lado.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['BrTab', 'BrTabPanel'],
      extraImports: [{ text: "import { useState } from 'react'" }],
      setup: [line('const [tab, setTab] = useState(0)')],
      body: jsx(
        'BrTab',
        [{ text: `items={[${tabs.slice(0, Number(v.count)).map(([n]) => `'${n}'`).join(', ')}]}`, key: 'count' }, { text: 'activeIndex={tab}' }, { text: 'onChange={setTab}' }, flag('dense', v.dense)],
        tabs.slice(0, Number(v.count)).map(([name], i) => line(`<BrTabPanel index={${i}} activeIndex={tab}>${name}</BrTabPanel>`, 'count')),
      ),
    }),
  props: propTable<TabProps>()([
    { name: 'items', type: 'ReactNode[]', default: '—', description: 'Rótulos das abas.' },
    { name: 'activeIndex', type: 'number', default: '—', description: 'Aba aberta.' },
    { name: 'onChange', type: '(index: number) => void', default: '—', description: 'Chamado ao trocar.' },
    { name: 'dense', type: 'boolean', default: 'false', description: 'Variante de densidade das abas.' },
  ]),
}

export default doc
