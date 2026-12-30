import { FormControl, Radio, RadioGroup } from '@primer/react'
import type { ComponentProps } from 'react'
import { flag, jsx, line, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const options = ['Permitir merge commit', 'Permitir squash', 'Permitir rebase']

const doc: ComponentDoc = {
  controls: [
    bool('caption', 'Legenda', true, { prop: false }),
    bool('error', 'Erro no grupo', false, { prop: 'variant' }),
    bool('required', 'Obrigatório'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <RadioGroup name="merge" required={values.required as boolean} disabled={values.disabled as boolean}>
      <RadioGroup.Label>Forma de mesclar</RadioGroup.Label>
      {values.caption ? <RadioGroup.Caption>Vale para os próximos pull requests.</RadioGroup.Caption> : null}
      {options.map((option) => (
        <FormControl key={option}>
          <Radio value={option} />
          <FormControl.Label>{option}</FormControl.Label>
        </FormControl>
      ))}
      {values.error ? <RadioGroup.Validation variant="error">Escolha uma opção.</RadioGroup.Validation> : null}
    </RadioGroup>
  ),
  Usage: () => <Usage intro="Uma escolha entre opções que se excluem, com rótulo e validação do grupo." tips={['Muitas opções: Select.', 'Trocar de opção não deve salvar nem navegar sozinho.']} />,
  code: (v) =>
    example({
      imports: ['FormControl', 'Radio', 'RadioGroup'],
      body: jsx('RadioGroup', [{ text: 'name="merge"' }, flag('required', v.required), flag('disabled', v.disabled)], [
        line('<RadioGroup.Label>Forma de mesclar</RadioGroup.Label>'),
        ...(v.caption ? [line('<RadioGroup.Caption>Vale para os próximos pull requests.</RadioGroup.Caption>', 'caption')] : []),
        line('<FormControl>'),
        line('  <Radio value="squash" />'),
        line('  <FormControl.Label>Permitir squash</FormControl.Label>'),
        line('</FormControl>'),
        ...(v.error ? [line('<RadioGroup.Validation variant="error">Escolha uma opção.</RadioGroup.Validation>', 'error')] : []),
      ]),
    }),
  props: propTable<ComponentProps<typeof RadioGroup>>()([
    { name: 'name', type: 'string', default: 'obrigatório', description: 'Nome comum dos rádios.' },
    { name: 'onChange', type: '(valor: string | null) => void', default: '—', description: 'Ao escolher.' },
    { name: 'required', type: 'boolean', default: 'false', description: 'Obrigatório.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa todas.' },
  ]),
}
export default doc
