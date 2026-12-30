import { Checkbox, CheckboxGroup, FormControl } from '@primer/react'
import type { ComponentProps } from 'react'
import { flag, jsx, line, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const options = ['Issues', 'Pull requests', 'Releases']

const doc: ComponentDoc = {
  controls: [
    bool('caption', 'Legenda', true, { prop: false }),
    bool('error', 'Erro no grupo', false, { prop: 'variant' }),
    bool('required', 'Obrigatório'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <CheckboxGroup required={values.required as boolean} disabled={values.disabled as boolean}>
      <CheckboxGroup.Label>Notificar sobre</CheckboxGroup.Label>
      {values.caption ? <CheckboxGroup.Caption>Vale só para este repositório.</CheckboxGroup.Caption> : null}
      {options.map((option) => (
        <FormControl key={option}>
          <Checkbox value={option} defaultChecked={option === 'Issues'} />
          <FormControl.Label>{option}</FormControl.Label>
        </FormControl>
      ))}
      {values.error ? <CheckboxGroup.Validation variant="error">Marque pelo menos uma opção.</CheckboxGroup.Validation> : null}
    </CheckboxGroup>
  ),
  Usage: () => <Usage intro="Várias caixas sob um mesmo rótulo; a validação é do grupo." tips={['Sempre dê um rótulo ao grupo.', 'Ordene de forma previsível.']} />,
  code: (v) =>
    example({
      imports: ['Checkbox', 'CheckboxGroup', 'FormControl'],
      body: jsx('CheckboxGroup', [flag('required', v.required), flag('disabled', v.disabled)], [
        line('<CheckboxGroup.Label>Notificar sobre</CheckboxGroup.Label>'),
        ...(v.caption ? [line('<CheckboxGroup.Caption>Vale só para este repositório.</CheckboxGroup.Caption>', 'caption')] : []),
        line('<FormControl>'),
        line('  <Checkbox value="Issues" defaultChecked />'),
        line('  <FormControl.Label>Issues</FormControl.Label>'),
        line('</FormControl>'),
        ...(v.error ? [line('<CheckboxGroup.Validation variant="error">Marque pelo menos uma opção.</CheckboxGroup.Validation>', 'error')] : []),
      ]),
    }),
  props: propTable<ComponentProps<typeof CheckboxGroup>>()([
    { name: 'onChange', type: '(marcados: string[]) => void', default: '—', description: 'Ao mudar a seleção.' },
    { name: 'required', type: 'boolean', default: 'false', description: 'Obrigatório.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa todas.' },
  ]),
}
export default doc
