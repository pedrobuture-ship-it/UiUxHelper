import type { ComponentProps } from 'react'
import { BrDateTimePicker } from '@govbr-ds/react-components'
import { flag, jsx, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { DatePicker } from '../context'
import { example, statusControls, statusDocs, statusProps } from '../kit'

type PickerProps = ComponentProps<typeof BrDateTimePicker>

const toProps = (v: Values): PickerProps => ({
  label: String(v.label),
  dataType: v.dataType as PickerProps['dataType'],
  dataMode: v.range && v.dataType === 'date' ? 'range' : 'single',
  disabled: v.disabled as boolean,
  ...statusProps(v.status, v.feedbackText),
})

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Rótulo', 'Data do atendimento'),
    choice('dataType', 'Tipo', 'date', [
      ['date', 'Data'],
      ['time', 'Hora'],
      ['date-time', 'Data e hora'],
    ]),
    bool('range', 'Intervalo de datas', false, { prop: 'dataMode', hint: 'Vale para o tipo Data.' }),
    ...statusControls,
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <DatePicker key={`${values.dataType}-${values.range}`} {...toProps(values)} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Campo de data e hora com <b>calendário</b>. Digitar continua possível: nem toda data se escolhe melhor no calendário.
        </>
      }
      sections={[
        {
          title: 'Data conhecida',
          good: { caption: 'Marcar um dia próximo: o calendário ajuda.', node: <DatePicker label="Dia do agendamento" /> },
          bad: {
            caption: 'Nascimento pede voltar décadas; deixe claro que dá para digitar.',
            node: <DatePicker label="Nascimento (clique e volte os anos)" allowInput={false} />,
          },
        },
      ]}
      tips={['Mostre o formato esperado: DD/MM/AAAA.', 'Bloqueie dias indisponíveis com minDate e maxDate.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['BrDateTimePicker'],
      body: jsx('BrDateTimePicker', [
        str('label', v.label),
        str('dataType', v.dataType, 'date'),
        !!v.range && v.dataType === 'date' && { key: 'range', text: 'dataMode="range"' },
        str('status', v.status, ''),
        !!v.feedbackText && str('feedbackText', v.feedbackText),
        flag('disabled', v.disabled),
      ]),
    }),
  props: propTable<PickerProps>()([
    { name: 'dataType', type: "'date' | 'time' | 'date-time' | 'month'", default: "'date'", description: 'O que se escolhe.' },
    { name: 'dataMode', type: "'single' | 'range'", default: "'single'", description: 'Uma data ou um intervalo.' },
    { name: 'minDate', type: 'string | Date', default: '—', description: 'Primeiro dia permitido.' },
    { name: 'maxDate', type: 'string | Date', default: '—', description: 'Último dia permitido.' },
    { name: 'allowInput', type: 'boolean', default: 'true', description: 'Permite digitar.' },
    { name: 'onDateChange', type: '(data?: Date) => void', default: '—', description: 'Chamado ao escolher.' },
    ...statusDocs,
  ]),
}

export default doc
