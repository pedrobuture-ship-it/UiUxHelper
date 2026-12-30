import { useMemo, useState } from 'react'
import { Button } from '@astryxdesign/core/Button'
import { Timer, type TimerProps } from '@astryxdesign/core/Timer'
import { jsx, line, propTable, str } from '../../code'
import { choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

function Demo({ values }: { values: Values }) {
  const [run, setRun] = useState(0)
  const startTime = useMemo(() => Date.now() - Number(values.ago) * 1000, [values.ago, run])
  return (
    <div style={{ display: 'grid', gap: 12, justifyItems: 'center' }}>
      <Timer startTime={startTime} format={values.format as TimerProps['format']} type="large" />
      <Button label="Recomeçar" onClick={() => setRun(run + 1)} />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('format', 'Formato', 'elapsed', [['elapsed', 'Unidades'], ['clock', 'Relógio']]),
    choice('ago', 'Começou há', '0', [['0', 'agora'], ['75', '75 s'], ['3720', '1 h 2 min']], { prop: 'startTime' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Timer conta o <b>tempo decorrido de um trabalho em andamento</b>, sem redesenhar o React a cada segundo.</>}
      sections={[
        {
          title: 'Duração ou data',
          good: { caption: 'Há quanto tempo a tarefa roda.', node: <div className="row">Gerando relatório · <Timer /></div> },
          bad: { caption: 'Quando algo aconteceu é Timestamp.', node: <div className="row">Criado há <Timer startTime={0} /></div> },
        },
      ]}
      tips={['Não ponha aria-live: seria um anúncio a cada segundo.', 'Se o trabalho começou antes da tela, passe startTime.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Timer'],
      setup: [v.ago !== '0' && line(`const inicio = Date.now() - ${Number(v.ago) * 1000}`, 'ago'), v.ago !== '0' && ''],
      body: jsx('Timer', [v.ago !== '0' && line('startTime={inicio}', 'ago'), str('format', v.format, 'elapsed')]),
    }),
  props: propTable<TimerProps>()([
    { name: 'startTime', type: 'number (ms Unix)', default: 'ao montar', description: 'Começo da contagem.' },
    { name: 'format', type: "'elapsed' | 'clock'", default: "'elapsed'", description: 'Unidades compactas ou relógio.' },
    { name: 'type', type: 'tipo do Text', default: "'supporting'", description: 'Tipografia.' },
    { name: 'color', type: 'cor do Text', default: "'secondary'", description: 'Cor.' },
  ]),
}

export default doc
