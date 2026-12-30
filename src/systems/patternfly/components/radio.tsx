import { useState } from 'react'
import { Radio, type RadioProps } from '@patternfly/react-core'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, useStateImport } from '../kit'

const plans = [
  ['monthly', 'Mensal'],
  ['yearly', 'Anual'],
  ['usage', 'Por uso'],
]

function Demo({ values }: { values: Values }) {
  const [plan, setPlan] = useState('monthly')
  return (
    <div className={values.layout === 'row' ? 'row' : 'stack'} style={{ gap: values.layout === 'row' ? 24 : 8 }} role="radiogroup" aria-label="Cobrança">
      {plans.map(([id, label]) => (
        <Radio
          key={id}
          id={`pf-radio-${id}`}
          name="pf-radio-preview"
          label={label}
          description={values.description ? 'Pode trocar depois.' : undefined}
          isChecked={plan === id}
          labelPosition={values.labelPosition as RadioProps['labelPosition']}
          isDisabled={values.isDisabled as boolean}
          isValid={!values.invalid}
          onChange={() => setPlan(id)}
        />
      ))}
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('layout', 'Disposição', 'column', [['column', 'Em coluna', 'Mais fácil de comparar.'], ['row', 'Em linha', 'Até três opções curtas, quando falta altura.']], { prop: false }),
    choice('labelPosition', 'Posição do rótulo', 'end', [['end', 'Depois'], ['start', 'Antes']]),
    bool('description', 'Descrição', false),
    bool('invalid', 'Inválido', false, { prop: 'isValid' }),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Radio é para <b>uma única escolha</b> entre duas a cinco opções que se excluem, todas visíveis.
        </>
      }
      sections={[
        {
          title: 'Quantidade',
          good: { caption: 'Poucas opções à vista.', node: <Demo values={{ layout: 'column' }} /> },
          bad: { caption: 'Uma opção só não se desmarca: use Checkbox.', node: <Radio id="pf-r-bad" name="pf-r-bad" label="Aceito os termos" /> },
        },
      ]}
      tips={['Deixe uma opção já marcada quando houver um padrão seguro.', 'Mais de cinco opções: Select.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Radio'],
      extraImports: [useStateImport],
      setup: [line("const [plan, setPlan] = useState('monthly')"), line('')],
      body: [
        line('<>'),
        ...['monthly', 'yearly'].flatMap((id, i) =>
          jsx('Radio', [
            { text: `id="${id}"` },
            { text: 'name="cobranca"' },
            { text: `label="${i ? 'Anual' : 'Mensal'}"` },
            !!v.description && { key: 'description', text: 'description="Pode trocar depois."' },
            { text: `isChecked={plan === '${id}'}` },
            str('labelPosition', v.labelPosition, 'end'),
            !!v.invalid && { key: 'invalid', text: 'isValid={false}' },
            flag('isDisabled', v.isDisabled),
            { text: `onChange={() => setPlan('${id}')}` },
          ]).map((l) => ({ ...l, text: `  ${l.text}` })),
        ),
        line('</>'),
      ],
    }),
  props: propTable<RadioProps>()([
    { name: 'id', type: 'string', default: '— (obrigatório)', description: 'Identificador.' },
    { name: 'name', type: 'string', default: '— (obrigatório)', description: 'Mesmo nome em todas as opções do grupo.' },
    { name: 'label', type: 'ReactNode', default: '—', description: 'Rótulo.' },
    { name: 'isChecked', type: 'boolean', default: '—', description: 'Marcada.' },
    { name: 'onChange', type: '(event, checked) => void', default: '—', description: 'Ao marcar.' },
    { name: 'description', type: 'ReactNode', default: '—', description: 'Explicação.' },
    { name: 'body', type: 'ReactNode', default: '—', description: 'Conteúdo extra.' },
    { name: 'labelPosition', type: "'start' | 'end'", default: "'end'", description: 'Lado do rótulo.' },
    { name: 'isValid', type: 'boolean', default: 'true', description: 'Cor de erro quando falso.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa.' },
  ]),
}

export default doc
