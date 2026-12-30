import { TimePicker, type TimePickerProps } from '@patternfly/react-core'
import { flag, jsx, propTable, raw } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { useAppendTo } from '../context'
import { example } from '../kit'

function Demo({ values }: { values: Values }) {
  const appendTo = useAppendTo()
  return (
    <TimePicker
      key={`${values.is24Hour}${values.stepMinutes}${values.includeSeconds}${values.limits}`}
      aria-label="Horário"
      placeholder={values.is24Hour ? 'hh:mm' : 'hh:mm AM'}
      is24Hour={values.is24Hour as boolean}
      includeSeconds={values.includeSeconds as boolean}
      stepMinutes={Number(values.stepMinutes)}
      minTime={values.limits ? '9:00' : undefined}
      maxTime={values.limits ? '18:00' : undefined}
      invalidFormatErrorMessage="Horário em formato inválido."
      invalidMinMaxErrorMessage="Escolha entre 9h e 18h."
      isDisabled={values.isDisabled as boolean}
      menuAppendTo={appendTo}
      width="180px"
    />
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('is24Hour', '24 horas', true),
    choice('stepMinutes', 'Intervalo das sugestões', '30', [['15', '15 min'], ['30', '30 min'], ['60', '1 h']]),
    bool('includeSeconds', 'Segundos', false),
    bool('limits', 'Horário comercial', false, { prop: 'minTime / maxTime' }),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div style={{ minHeight: 300 }}>
      <Demo values={values} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Time picker aceita um horário <b>digitado ou escolhido</b> numa lista de sugestões.
        </>
      }
      sections={[
        {
          title: 'Formato',
          good: { caption: 'No Brasil, 24 horas.', node: <Demo values={{ is24Hour: true, stepMinutes: '30' }} /> },
          bad: { caption: 'AM e PM pedem uma conversão a mais.', node: <Demo values={{ is24Hour: false, stepMinutes: '30' }} /> },
        },
      ]}
      tips={['Diga o fuso quando as pessoas estiverem em lugares diferentes.', 'Para data e hora juntas, combine com o Date picker.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['TimePicker'],
      body: jsx('TimePicker', [
        { text: 'aria-label="Horário"' },
        flag('is24Hour', v.is24Hour),
        flag('includeSeconds', v.includeSeconds),
        raw('stepMinutes', v.stepMinutes !== '30', `stepMinutes={${v.stepMinutes}}`),
        raw('limits', v.limits, 'minTime="9:00" maxTime="18:00"'),
        flag('isDisabled', v.isDisabled),
      ]),
    }),
  props: propTable<TimePickerProps>()([
    { name: 'time', type: 'string | Date', default: "''", description: 'Valor.' },
    { name: 'onChange', type: '(event, time, hour, minute, seconds, isValid) => void', default: '—', description: 'Ao digitar ou escolher.' },
    { name: 'is24Hour', type: 'boolean', default: 'false', description: 'Formato de 24 horas.' },
    { name: 'includeSeconds', type: 'boolean', default: 'false', description: 'Com segundos.' },
    { name: 'stepMinutes', type: 'number', default: '30', description: 'Intervalo das sugestões.' },
    { name: 'minTime', type: 'string | Date', default: '—', description: 'Mais cedo permitido.' },
    { name: 'maxTime', type: 'string | Date', default: '—', description: 'Mais tarde permitido.' },
    { name: 'menuAppendTo', type: "HTMLElement | () => HTMLElement | 'inline' | 'parent'", default: "'inline'", description: 'Onde a lista é montada.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa.' },
  ]),
}

export default doc
