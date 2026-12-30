import { RelativeTime, Text } from '@primer/react'
import type { ComponentProps } from 'react'
import { jsx, propTable, str } from '../../code'
import { choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = ComponentProps<typeof RelativeTime>

const offsets: Record<string, number> = { '-90s': -90e3, '-3h': -3 * 36e5, '-3d': -3 * 864e5, '-90d': -90 * 864e5, '+2d': 2 * 864e5 }

const doc: ComponentDoc = {
  controls: [
    choice('when', 'Quando', '-3d', [['-90s', 'Há pouco'], ['-3h', 'Há horas'], ['-3d', 'Há dias'], ['-90d', 'Há meses'], ['+2d', 'Futuro']], { prop: 'date' }),
    choice('format', 'Formato', 'auto', [['auto', 'Automático'], ['relative', 'Relativo'], ['datetime', 'Data'], ['duration', 'Duração'], ['elapsed', 'Decorrido'], ['micro', 'Micro']]),
  ],
  Preview: ({ values }) => (
    <Text>
      Atualizado <RelativeTime lang="pt-BR" date={new Date(Date.now() + offsets[String(values.when)])} format={values.format as Props['format']} />
    </Text>
  ),
  Usage: () => <Usage intro="Datas no idioma da pessoa, relativas quando recentes, atualizadas sozinhas." tips={['Para validade de chaves e certificados, mostre a data completa.', 'O texto exato fica disponível no title.']} />,
  code: (v) =>
    example({
      imports: ['RelativeTime'],
      body: jsx('RelativeTime', [{ key: 'when', text: "date={new Date('2026-12-26T14:00:00Z')}" }, { text: 'lang="pt-BR"' }, str('format', v.format, 'auto')]),
    }),
  props: propTable<Props>()([
    { name: 'date', type: 'Date', default: '—', description: 'O momento (ou datetime em texto ISO).' },
    { name: 'format', type: "'auto' | 'relative' | 'datetime' | 'duration' | 'elapsed' | 'micro'", default: "'auto'", description: 'Como escrever.' },
    { name: 'threshold', type: 'duração ISO', default: "'P30D'", description: 'Depois disso vira data.' },
    { name: 'tense', type: "'auto' | 'past' | 'future'", default: "'auto'", description: 'Força passado ou futuro.' },
    { name: 'lang', type: 'string', default: 'da página', description: 'Idioma.' },
  ]),
}
export default doc
