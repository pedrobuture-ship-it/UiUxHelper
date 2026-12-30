import { useState, type ComponentProps } from 'react'
import { BrRadioGroup } from '@govbr-ds/react-components'
import { flag, jsx, propTable, str } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type GroupProps = ComponentProps<typeof BrRadioGroup>

const options = [
  { id: 'gv-manha', label: 'Manhã', value: 'manha' },
  { id: 'gv-tarde', label: 'Tarde', value: 'tarde' },
  { id: 'gv-noite', label: 'Noite (indisponível)', value: 'noite', disabled: true },
]

// A biblioteca sempre marca pela prop `value`: sem guardar a escolha, o rádio não muda.
function Group(props: Omit<GroupProps, 'value' | 'onChange'>) {
  const [value, setValue] = useState('')
  return <BrRadioGroup {...props} value={value} onChange={(e) => setValue(e.target.value)} />
}

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Título', 'Qual o melhor horário?'),
    txt('info', 'Ajuda', 'Escolha uma opção.'),
    bool('inline', 'Lado a lado'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div style={{ textAlign: 'left' }}>
      <Group
        name="gv-horario"
        title={String(values.title)}
        info={String(values.info) || undefined}
        inline={values.inline as boolean}
        disabled={values.disabled as boolean}
        options={options}
      />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Grupo de opções excludentes montado a partir de uma <b>lista</b>, com título e ajuda.
        </>
      }
      sections={[
        {
          title: 'Opções',
          good: { caption: 'Alternativas claras e sem sobreposição.', node: <Group name="gv-faixa-a" title="Idade" options={[{ id: 'a1', label: 'Até 17 anos', value: '1' }, { id: 'a2', label: '18 a 59 anos', value: '2' }, { id: 'a3', label: '60 ou mais', value: '3' }]} /> },
          bad: { caption: '18 anos cabe em duas opções.', node: <Group name="gv-faixa-b" title="Idade" options={[{ id: 'b1', label: 'Até 18 anos', value: '1' }, { id: 'b2', label: '18 a 60 anos', value: '2' }]} /> },
        },
      ]}
      tips={['Ofereça "Prefiro não informar" quando a pergunta for sensível.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['BrRadioGroup'],
      extraImports: [{ text: "import { useState } from 'react'" }],
      setup: [
        { text: "const options = [{ label: 'Manhã', value: 'manha' }, { label: 'Tarde', value: 'tarde' }]" },
        { text: "const [value, setValue] = useState('')" },
        { text: '' },
      ],
      body: jsx('BrRadioGroup', [
        { text: 'name="horario"' },
        str('title', v.title),
        !!v.info && str('info', v.info),
        { text: 'options={options}' },
        { text: 'value={value}' },
        { text: 'onChange={(e) => setValue(e.target.value)}' },
        flag('inline', v.inline),
        flag('disabled', v.disabled),
      ]),
    }),
  props: propTable<GroupProps>()([
    { name: 'name', type: 'string', default: '—', description: 'Nome do grupo.' },
    { name: 'options', type: '{ id?, label?, value?, disabled? }[]', default: '—', description: 'As alternativas.' },
    { name: 'title', type: 'string', default: '—', description: 'Pergunta do grupo.' },
    { name: 'info', type: 'string', default: '—', description: 'Texto de ajuda.' },
    { name: 'value', type: 'string | number', default: '—', description: 'Opção marcada.' },
    { name: 'onChange', type: '(event) => void', default: '—', description: 'Chamado ao escolher.' },
    { name: 'inline', type: 'boolean', default: 'false', description: 'Lado a lado.' },
  ]),
}

export default doc
