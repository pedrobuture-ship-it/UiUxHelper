import { Timestamp, TimestampTooltipVariant, type TimestampProps } from '@patternfly/react-core'
import { propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lines } from '../kit'

const when = new Date(Date.UTC(2026, 2, 12, 17, 45, 8))

function Demo({ values }: { values: Values }) {
  const format = (v: unknown) => (v && v !== 'none' ? (v as TimestampProps['dateFormat']) : undefined)
  return (
    <Timestamp
      date={when}
      locale="pt-BR"
      dateFormat={format(values.dateFormat)}
      timeFormat={format(values.timeFormat)}
      shouldDisplayUTC={values.utc as boolean}
      is12Hour={values.is12Hour as boolean}
      tooltip={values.tooltip ? { variant: TimestampTooltipVariant.default } : undefined}
    />
  )
}

const options: [string, string][] = [['none', 'Nenhum'], ['short', 'Curto'], ['medium', 'Médio'], ['long', 'Longo'], ['full', 'Completo']]

const doc: ComponentDoc = {
  controls: [
    choice('dateFormat', 'Data', 'medium', options, { prop: 'dateFormat' }),
    choice('timeFormat', 'Hora', 'short', options, { prop: 'timeFormat' }),
    bool('is12Hour', 'Relógio de 12 horas', false, { prop: 'is12Hour' }),
    bool('utc', 'Mostrar em UTC', false, { prop: 'shouldDisplayUTC' }),
    bool('tooltip', 'Dica com o UTC', false, { prop: 'tooltip' }),
  ],
  Preview: ({ values }) => <Demo key={JSON.stringify(values)} values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Data e hora de um acontecimento, formatadas no <b>idioma e fuso</b> da pessoa.
        </>
      }
      sections={[
        {
          title: 'O mínimo',
          good: { caption: 'Data, hora e fuso, quando o horário importa.', node: <Demo values={{ dateFormat: 'medium', timeFormat: 'long' }} /> },
          bad: { caption: '“12/03” sozinho não diz o ano, a hora nem o fuso.', node: <span>12/03</span> },
        },
      ]}
      tips={['Informe o locale: sem ele vale o do navegador.', 'A dica em UTC ajuda equipes em fusos diferentes.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Timestamp', ...(v.tooltip ? ['TimestampTooltipVariant'] : [])],
      body: lines(
        '<Timestamp',
        "  date={new Date('2026-03-12T17:45:08Z')}",
        '  locale="pt-BR"',
        v.dateFormat !== 'none' && [`  dateFormat="${v.dateFormat}"`, 'dateFormat'],
        v.timeFormat !== 'none' && [`  timeFormat="${v.timeFormat}"`, 'timeFormat'],
        !!v.is12Hour && ['  is12Hour', 'is12Hour'],
        !!v.utc && ['  shouldDisplayUTC', 'utc'],
        !!v.tooltip && ['  tooltip={{ variant: TimestampTooltipVariant.default }}', 'tooltip'],
        '/>',
      ),
    }),
  props: propTable<TimestampProps>()([
    { name: 'date', type: 'Date', default: 'agora', description: 'O momento.' },
    { name: 'dateFormat', type: "'full' | 'long' | 'medium' | 'short'", default: '—', description: 'Formato da data.' },
    { name: 'timeFormat', type: "'full' | 'long' | 'medium' | 'short'", default: '—', description: 'Formato da hora.' },
    { name: 'locale', type: 'string', default: 'o do navegador', description: 'Idioma.' },
    { name: 'is12Hour', type: 'boolean', default: 'conforme o idioma', description: 'Relógio de 12 horas.' },
    { name: 'shouldDisplayUTC', type: 'boolean', default: 'false', description: 'Mostra em UTC.' },
    { name: 'displaySuffix', type: 'string', default: '—', description: 'Sufixo no lugar do nome do fuso.' },
    { name: 'tooltip', type: '{ variant, content?, suffix? }', default: '—', description: 'Dica com mais detalhe.' },
  ]),
}

export default doc
