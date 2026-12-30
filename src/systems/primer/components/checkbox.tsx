import { Checkbox, FormControl } from '@primer/react'
import { useState, type ComponentProps } from 'react'
import { flag, jsx, line, propTable, str, text } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = ComponentProps<typeof Checkbox>

function Demo({ values }: { values: Values }) {
  const [checked, setChecked] = useState(true)
  return (
    <FormControl disabled={values.disabled as boolean}>
      <Checkbox checked={checked} indeterminate={values.indeterminate as boolean} onChange={(e) => setChecked(e.target.checked)} />
      <FormControl.Label>{String(values.label)}</FormControl.Label>
      {values.caption ? <FormControl.Caption>No máximo um e-mail por dia.</FormControl.Caption> : null}
    </FormControl>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Rótulo', 'Receber resumo diário', { prop: false }),
    bool('caption', 'Legenda', false, { prop: false }),
    bool('indeterminate', 'Indeterminado', false, { hint: 'Quando só parte dos itens filhos está marcada.' }),
    choice('status', 'Validação', 'nenhum', [['nenhum', 'Nenhuma'], ['error', 'Erro'], ['success', 'Sucesso']], { prop: 'validationStatus' }),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="Liga ou desliga uma opção, que vale quando o formulário é enviado." tips={['Se o efeito é imediato, use ToggleSwitch.', 'Escreva o rótulo como afirmação positiva.', 'Várias juntas: CheckboxGroup.']} />,
  code: (v) =>
    example({
      imports: ['Checkbox', 'FormControl'],
      body: jsx('FormControl', [flag('disabled', v.disabled)], [
        ...jsx('Checkbox', [flag('indeterminate', v.indeterminate), str('status', v.status, 'nenhum', 'validationStatus')]),
        line(`<FormControl.Label>${text('label', v.label).text}</FormControl.Label>`, 'label'),
        ...(v.caption ? [line('<FormControl.Caption>No máximo um e-mail por dia.</FormControl.Caption>', 'caption')] : []),
      ]),
    }),
  props: propTable<Props>()([
    { name: 'checked', type: 'boolean', default: '—', description: 'Marcado (controlado).' },
    { name: 'defaultChecked', type: 'boolean', default: '—', description: 'Marcado no início.' },
    { name: 'indeterminate', type: 'boolean', default: 'false', description: 'Estado parcial.' },
    { name: 'onChange', type: '(evento) => void', default: '—', description: 'Ao mudar.' },
    { name: 'validationStatus', type: "'error' | 'success'", default: '—', description: 'Estado de validação.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa.' },
  ]),
}
export default doc
