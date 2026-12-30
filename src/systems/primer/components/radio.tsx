import { FormControl, Radio } from '@primer/react'
import type { ComponentProps } from 'react'
import { flag, jsx, line, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [bool('caption', 'Legenda', true, { prop: false }), bool('disabled', 'Desativado')],
  Preview: ({ values }) => (
    <div role="radiogroup" aria-label="Visibilidade" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {['Público', 'Privado'].map((option, i) => (
        <FormControl key={option} disabled={values.disabled as boolean}>
          <Radio name="visibilidade-solta" value={option} defaultChecked={i === 0} />
          <FormControl.Label>{option}</FormControl.Label>
          {values.caption ? <FormControl.Caption>{i ? 'Só quem você convidar.' : 'Qualquer pessoa vê.'}</FormControl.Caption> : null}
        </FormControl>
      ))}
    </div>
  ),
  Usage: () => <Usage intro="Uma opção entre poucas, todas à vista. Na prática, use dentro de um RadioGroup." tips={['Um rádio nunca fica sozinho.', 'Deixe uma opção segura já marcada quando fizer sentido.']} />,
  code: (v) =>
    example({
      imports: ['FormControl', 'Radio'],
      body: jsx('FormControl', [flag('disabled', v.disabled)], [
        line('<Radio name="visibilidade" value="publico" defaultChecked />'),
        line('<FormControl.Label>Público</FormControl.Label>'),
        ...(v.caption ? [line('<FormControl.Caption>Qualquer pessoa vê.</FormControl.Caption>', 'caption')] : []),
      ]),
    }),
  props: propTable<ComponentProps<typeof Radio>>()([
    { name: 'value', type: 'string', default: 'obrigatório', description: 'Valor da opção.' },
    { name: 'name', type: 'string', default: '—', description: 'Agrupa as opções (dispensável no RadioGroup).' },
    { name: 'checked', type: 'boolean', default: '—', description: 'Marcado (controlado).' },
    { name: 'onChange', type: '(evento) => void', default: '—', description: 'Ao escolher.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa.' },
  ]),
}
export default doc
