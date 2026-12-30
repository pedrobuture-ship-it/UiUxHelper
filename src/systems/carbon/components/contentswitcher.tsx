import { ContentSwitcher, Switch, type ContentSwitcherProps } from '@carbon/react'
import { useState } from 'react'
import { jsx, line, propTable, str } from '../../code'
import { choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const views = ['Lista', 'Quadro', 'Agenda']

function Demo({ values }: { values: Values }) {
  const [index, setIndex] = useState(0)
  return (
    <div className="stack" style={{ width: 340 }}>
      <ContentSwitcher size={values.size as ContentSwitcherProps['size']} selectedIndex={index} onChange={({ index }) => setIndex(index ?? 0)}>
        {views.map((v) => (
          <Switch key={v} name={v} text={v} />
        ))}
      </ContentSwitcher>
      <p>Visão em {views[index].toLowerCase()} dos mesmos 12 itens.</p>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [choice('size', 'Tamanho', 'md', ['sm', 'md', 'lg'])],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro="Alterna a forma de ver o mesmo conteúdo. Para conteúdos diferentes, use Tabs."
      sections={[
        {
          title: 'O que muda',
          good: { caption: 'Mesmos dados, outra apresentação.', node: <Demo values={{ size: 'sm' }} /> },
          bad: { caption: 'Assuntos diferentes pedem abas.', node: <ContentSwitcher size="sm" onChange={() => {}}><Switch name="p" text="Perfil" /><Switch name="f" text="Faturas" /></ContentSwitcher> },
        },
      ]}
    />
  ),
  code: (v) => example({ imports: ['ContentSwitcher', 'Switch'], body: jsx('ContentSwitcher', [str('size', v.size, 'md'), { text: 'onChange={({ index }) => console.log(index)}' }], views.map((x) => line(`<Switch name="${x.toLowerCase()}" text="${x}" />`))) }),
  props: propTable<ContentSwitcherProps>()([
    { name: 'selectedIndex', type: 'number', default: '0', description: 'Opção ativa.' },
    { name: 'onChange', type: '({ index, name, text }) => void', default: 'obrigatório', description: 'Ao trocar.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Altura.' },
    { name: 'selectionMode', type: "'automatic' | 'manual'", default: "'automatic'", description: 'Se a seta do teclado já seleciona.' },
  ]),
}
export default doc
