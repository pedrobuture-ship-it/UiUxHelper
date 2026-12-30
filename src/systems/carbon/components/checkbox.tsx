import { Checkbox, CheckboxGroup, type CheckboxProps } from '@carbon/react'
import { useState } from 'react'
import { jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const items = ['E-mail', 'SMS', 'Aplicativo']

function Demo({ values }: { values: Values }) {
  const [checked, setChecked] = useState<string[]>(['E-mail'])
  return (
    <CheckboxGroup legendText={String(values.legendText)} orientation={values.orientation as 'vertical'} invalid={values.invalid as boolean} invalidText="Escolha ao menos um" readOnly={values.readOnly as boolean}>
      {values.parent ? (
        <Checkbox id="cb-all" labelText="Todos" checked={checked.length === items.length} indeterminate={checked.length > 0 && checked.length < items.length} onChange={(_, d) => setChecked(d.checked ? items : [])} />
      ) : null}
      {items.map((item) => (
        <Checkbox key={item} id={`cb-${item}`} labelText={item} disabled={values.disabled as boolean} checked={checked.includes(item)} onChange={(_, d) => setChecked((c) => (d.checked ? [...c, item] : c.filter((x) => x !== item)))} />
      ))}
    </CheckboxGroup>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('legendText', 'Legenda do grupo', 'Como avisar você'),
    choice('orientation', 'Orientação', 'vertical', [['vertical', 'Vertical'], ['horizontal', 'Horizontal']]),
    bool('parent', 'Marcar todos', true, { prop: false, hint: 'Fica "indeterminado" quando só parte está marcada.' }),
    bool('invalid', 'Erro'),
    bool('readOnly', 'Só leitura'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro="Para marcar nenhuma, uma ou várias opções. Se só uma vale, use RadioButton; se o efeito é imediato, Toggle."
      sections={[
        {
          title: 'Texto da opção',
          good: { caption: 'Afirmativo: marcar significa sim.', node: <Checkbox id="u1" labelText="Receber o resumo semanal" /> },
          bad: { caption: 'Negação confunde.', node: <Checkbox id="u2" labelText="Não deixar de receber o resumo" /> },
        },
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['Checkbox', 'CheckboxGroup'],
      body: jsx('CheckboxGroup', [str('legendText', v.legendText), str('orientation', v.orientation, 'vertical'), v.invalid ? { key: 'invalid', text: 'invalid invalidText="Escolha ao menos um"' } : false, v.readOnly ? { key: 'readOnly', text: 'readOnly' } : false], [
        ...(v.parent ? [line('<Checkbox id="todos" labelText="Todos" indeterminate />', 'parent')] : []),
        line(`<Checkbox id="email" labelText="E-mail"${v.disabled ? ' disabled' : ''} />`, 'disabled'),
        line(`<Checkbox id="sms" labelText="SMS"${v.disabled ? ' disabled' : ''} />`, 'disabled'),
      ]),
    }),
  props: propTable<CheckboxProps>()([
    { name: 'labelText', type: 'ReactNode', default: 'obrigatório', description: 'Texto da opção.' },
    { name: 'checked', type: 'boolean', default: '—', description: 'Marcada (controlada).' },
    { name: 'indeterminate', type: 'boolean', default: 'false', description: 'Parte marcada.' },
    { name: 'onChange', type: '(event, { checked, id }) => void', default: '—', description: 'A cada clique.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa.' },
  ]),
}
export default doc
