import { useState } from 'react'
import { CheckboxInput, type CheckboxInputProps } from '@astryxdesign/core/CheckboxInput'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, fieldControls, fieldDocs, fieldLines, fieldProps, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState<boolean | 'indeterminate'>(false)
  return (
    <CheckboxInput
      {...fieldProps(values)}
      value={values.indeterminate ? 'indeterminate' : value}
      onChange={setValue}
      size={values.size as 'sm' | 'md'}
      isReadOnly={values.isReadOnly as boolean}
      isLoading={values.isLoading as boolean}
    />
  )
}

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('Receber o boletim', 'Um e-mail por mês.'),
    choice('size', 'Tamanho', 'md', [['sm', 'P'], ['md', 'M']]),
    bool('indeterminate', 'Parcial', false, { prop: 'value', hint: 'Para "marcar todos" quando só parte está marcada.' }),
    bool('isReadOnly', 'Somente leitura'),
    bool('isLoading', 'Carregando'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>CheckboxInput <b>liga ou desliga uma opção</b> que vale quando o formulário for enviado.</>}
      sections={[
        {
          title: 'Texto',
          good: { caption: 'Afirmação positiva.', node: <CheckboxInput label="Receber o boletim" value={false} onChange={() => {}} /> },
          bad: { caption: 'Negação obriga a pensar duas vezes.', node: <CheckboxInput label="Não deixar de não receber" value={false} onChange={() => {}} /> },
        },
      ]}
      tips={['Várias caixas sobre o mesmo assunto: CheckboxList.', 'Se vale na hora, use Switch.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['CheckboxInput'],
      extraImports: [useStateImport],
      setup: ["const [value, setValue] = useState<boolean | 'indeterminate'>(false)", ''],
      body: jsx('CheckboxInput', [
        ...fieldLines(v),
        line(v.indeterminate ? 'value="indeterminate"' : 'value={value}', 'indeterminate'),
        line('onChange={setValue}'),
        str('size', v.size, 'md'),
        flag('isReadOnly', v.isReadOnly),
        flag('isLoading', v.isLoading),
      ]),
    }),
  props: propTable<CheckboxInputProps>()([
    ...fieldDocs,
    { name: 'value', type: "boolean | 'indeterminate'", default: '—', description: 'Marcado, desmarcado ou parcial.' },
    { name: 'onChange', type: '(checked, event) => void', default: '—', description: 'Chamado ao alternar.' },
    { name: 'size', type: "'sm' | 'md'", default: "'md'", description: 'Tamanho.' },
    { name: 'isReadOnly', type: 'boolean', default: 'false', description: 'Mostra sem deixar mudar.' },
    { name: 'isLoading', type: 'boolean', default: 'false', description: 'Indicador de andamento.' },
  ]),
}

export default doc
