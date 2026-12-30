import { SelectItem, TimePicker, TimePickerSelect } from '@carbon/react'
import type { ComponentProps } from 'react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = ComponentProps<typeof TimePicker>

const doc: ComponentDoc = {
  controls: [txt('labelText', 'Rótulo', 'Horário'), choice('size', 'Tamanho', 'md', ['sm', 'md', 'lg']), bool('zone', 'Escolher fuso', true, { prop: false }), bool('invalid', 'Erro'), bool('disabled', 'Desativado')],
  Preview: ({ values }) => (
    <TimePicker id="carbon-time" labelText={String(values.labelText)} size={values.size as Props['size']} placeholder="hh:mm" pattern="([01][0-9]|2[0-3]):[0-5][0-9]" invalid={values.invalid as boolean} invalidText="Use hh:mm" disabled={values.disabled as boolean}>
      {values.zone ? (
        <TimePickerSelect id="carbon-time-zone" aria-label="Fuso">
          <SelectItem value="brt" text="Brasília" />
          <SelectItem value="utc" text="UTC" />
        </TimePickerSelect>
      ) : null}
    </TimePicker>
  ),
  Usage: () => <Usage intro="Hora digitada, com seletores ao lado para fuso ou AM/PM." tips={['No Brasil use o formato de 24 horas.', 'Havendo pessoas em fusos diferentes, mostre o fuso.']} />,
  code: (v) => example({ imports: ['TimePicker', ...(v.zone ? ['TimePickerSelect', 'SelectItem'] : [])], body: jsx('TimePicker', [{ text: 'id="horario"' }, str('labelText', v.labelText), str('size', v.size, 'md'), { text: 'placeholder="hh:mm"' }, v.invalid ? { key: 'invalid', text: 'invalid invalidText="Use hh:mm"' } : false, flag('disabled', v.disabled)], v.zone ? [line('<TimePickerSelect id="fuso" aria-label="Fuso">', 'zone'), line('  <SelectItem value="brt" text="Brasília" />'), line('</TimePickerSelect>', 'zone')] : undefined) }),
  props: propTable<Props>()([
    { name: 'labelText', type: 'ReactNode', default: '—', description: 'Rótulo.' },
    { name: 'placeholder', type: 'string', default: "'hh:mm'", description: 'Formato esperado.' },
    { name: 'pattern', type: 'string', default: '12 horas', description: 'Validação do texto.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Altura.' },
    { name: 'invalid', type: 'boolean', default: 'false', description: 'Estado de erro.' },
  ]),
}
export default doc
