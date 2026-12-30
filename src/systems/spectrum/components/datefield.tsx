import { DateField, TextField } from '@react-spectrum/s2'
import { parseDate, parseDateTime } from '@internationalized/date'
import type { ComponentProps } from 'react'
import { jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, fieldControls, fieldDocs, fieldLines, fieldProps, labelKey } from '../kit'

type Props = ComponentProps<typeof DateField>

const toProps = (v: Values) => ({
  ...fieldProps(v),
  granularity: v.granularity as 'day' | 'minute',
  defaultValue: v.filled ? (v.granularity === 'day' ? parseDate('2026-03-15') : parseDateTime('2026-03-15T14:30')) : undefined,
})

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('Data de nascimento'),
    choice('granularity', 'Precisão', 'day', [['day', 'Dia'], ['minute', 'Dia e hora']]),
    bool('filled', 'Com valor inicial', false, { prop: 'defaultValue' }),
  ],
  Preview: ({ values }) => <DateField key={String(values.granularity) + values.filled + labelKey(values)} {...toProps(values)} />,
  Usage: () => (
    <Usage
      intro={
        <>
          DateField é a data <b>digitada em partes</b> (dia, mês, ano), na ordem do idioma. É o mais rápido para datas que a pessoa sabe de cor.
        </>
      }
      sections={[
        {
          title: 'Campo certo para data',
          good: { caption: 'Cada parte é um trecho: não há formato para adivinhar.', node: <DateField label="Data de nascimento" /> },
          bad: { caption: 'Data em texto livre aceita qualquer coisa e exige explicar o formato.', node: <TextField label="Data de nascimento" description="Use dd/mm/aaaa." /> },
        },
      ]}
      tips={['Para escolher olhando os dias da semana, use DatePicker.', 'Defina minValue e maxValue quando houver limites e explique-os no texto de ajuda.']}
    />
  ),
  code: (v) => {
    const parse = v.granularity === 'day' ? 'parseDate' : 'parseDateTime'
    return example({
      imports: ['DateField'],
      extraImports: v.filled ? [`import { ${parse} } from '@internationalized/date'`] : [],
      body: jsx('DateField', [
        ...fieldLines(v),
        str('granularity', v.granularity, 'day'),
        !!v.filled && line(`defaultValue={${parse}('2026-03-15${v.granularity === 'day' ? '' : 'T14:30'}')}`, 'filled'),
      ]),
    })
  },
  props: propTable<Props>()([
    ...fieldDocs,
    { name: 'value', type: 'DateValue', default: '—', description: 'Valor, quando controlado.' },
    { name: 'defaultValue', type: 'DateValue', default: '—', description: 'Valor inicial.' },
    { name: 'onChange', type: '(value) => void', default: '—', description: 'Chamado quando muda.' },
    { name: 'granularity', type: "'day' | 'hour' | 'minute' | 'second'", default: 'pelo valor', description: 'Menor parte editável.' },
    { name: 'minValue', type: 'DateValue', default: '—', description: 'Primeira data permitida.' },
    { name: 'maxValue', type: 'DateValue', default: '—', description: 'Última data permitida.' },
    { name: 'placeholderValue', type: 'DateValue', default: 'hoje', description: 'Ponto de partida das setas.' },
  ]),
}

export default doc
