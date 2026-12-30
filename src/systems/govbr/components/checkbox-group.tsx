import { useState, type ComponentProps } from 'react'
import { BrCheckbox, BrCheckboxGroup } from '@govbr-ds/react-components'
import { indent, jsx, line, propTable, str, flag } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type GroupProps = ComponentProps<typeof BrCheckboxGroup>

const channels = ['E-mail', 'SMS', 'Aplicativo']

function Demo({ values }: { values: Values }) {
  const [chosen, setChosen] = useState(['E-mail'])
  const all = chosen.length === channels.length
  return (
    <div style={{ textAlign: 'left' }}>
      <BrCheckboxGroup
        title={String(values.title)}
        info={String(values.info) || undefined}
        inline={values.inline as boolean}
        checkAll={values.checkAll ? { id: 'gv-all', label: 'Todos os canais', checked: all } : undefined}
        onCheckAll={() => setChosen(all ? [] : channels)}
        onChange={setChosen}
      >
        {channels.map((c) => (
          <BrCheckbox key={c} id={`gv-${c}`} label={c} value={c} checked={chosen.includes(c)} onChange={() => {}} />
        ))}
      </BrCheckboxGroup>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Título', 'Onde você quer ser avisado?'),
    txt('info', 'Ajuda', 'Escolha um ou mais canais.'),
    bool('checkAll', 'Marcar todos'),
    bool('inline', 'Lado a lado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Grupo de caixas de seleção com <b>título comum</b>: a pessoa pode marcar várias, uma ou nenhuma.
        </>
      }
      sections={[
        {
          title: 'Pergunta',
          good: {
            caption: 'O título faz a pergunta; os itens respondem.',
            node: (
              <BrCheckboxGroup title="Que documentos você tem?">
                <BrCheckbox id="gv-doc-1" label="Identidade" value="1" />
                <BrCheckbox id="gv-doc-2" label="Passaporte" value="2" />
              </BrCheckboxGroup>
            ),
          },
          bad: {
            caption: 'Sem título, não se sabe o que está sendo escolhido.',
            node: (
              <div>
                <BrCheckbox id="gv-doc-3" label="Identidade" />
                <BrCheckbox id="gv-doc-4" label="Passaporte" />
              </div>
            ),
          },
        },
      ]}
      tips={['Liste em coluna; lado a lado só com poucos itens curtos.', '"Marcar todos" ajuda a partir de quatro ou cinco itens.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['BrCheckbox', 'BrCheckboxGroup'],
      body: jsx(
        'BrCheckboxGroup',
        [str('title', v.title), !!v.info && str('info', v.info), !!v.checkAll && { key: 'checkAll', text: "checkAll={{ label: 'Todos os canais' }}" }, flag('inline', v.inline)],
        indent(channels.map((c) => line(`<BrCheckbox label="${c}" value="${c}" />`)), 0),
      ),
    }),
  props: propTable<GroupProps>()([
    { name: 'title', type: 'string', default: '—', description: 'Pergunta do grupo.' },
    { name: 'info', type: 'string', default: '—', description: 'Texto de ajuda.' },
    { name: 'checkAll', type: '{ id?, label?, checked?, disabled? }', default: '—', description: 'Adiciona a opção de marcar todos.' },
    { name: 'onCheckAll', type: '(event) => void', default: '—', description: 'Chamado ao usar "marcar todos".' },
    { name: 'onChange', type: '(values: string[]) => void', default: '—', description: 'Valores marcados.' },
    { name: 'inline', type: 'boolean', default: 'false', description: 'Itens lado a lado.' },
  ]),
}

export default doc
