import { useState } from 'react'
import { ButtonTimed, type ButtonTimedProps } from 'baseui/button-timed'
import { flag, jsx, propTable, text } from '../../code'
import { bool, range, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

function Demo({ values }: { values: Values }) {
  const [round, setRound] = useState(0)
  const [done, setDone] = useState(false)
  return (
    <>
      <div style={{ width: 260 }}>
        <ButtonTimed key={round} initialTime={Number(values.initialTime)} paused={values.paused as boolean} onClick={() => setDone(true)}>
          {String(values.label)}
        </ButtonTimed>
      </div>
      <button type="button" className="again" onClick={() => (setRound(round + 1), setDone(false))}>
        {done ? 'Ação executada. Recomeçar' : 'Recomeçar contagem'}
      </button>
    </>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Texto', 'Aceitar corrida', { prop: 'children' }),
    range('initialTime', 'Segundos', 10, [3, 30, 1]),
    bool('paused', 'Pausado'),
  ],
  Preview: ({ values }) => <Demo key={String(values.initialTime)} values={values} />,
  Usage: () => (
    <Usage
      intro="Botão com contagem regressiva: se a pessoa não agir, a ação acontece sozinha ao fim do tempo."
      tips={['Só use quando agir sozinho for seguro e esperado.', 'Dê tempo suficiente para ler e, se possível, um jeito de cancelar.']}
    />
  ),
  code: (v) =>
    example({
      from: 'button-timed',
      imports: ['ButtonTimed'],
      body: jsx('ButtonTimed', [{ key: 'initialTime', text: `initialTime={${v.initialTime}}` }, flag('paused', v.paused), { key: undefined, text: 'onClick={() => aceitar()}' }], [text('label', v.label)]),
      setup: [{ text: 'const aceitar = () => {}' }],
    }),
  props: propTable<ButtonTimedProps>()([
    { name: 'initialTime', type: 'number', default: 'obrigatório', description: 'Segundos da contagem.' },
    { name: 'onClick', type: '() => void', default: 'obrigatório', description: 'Chamada no clique ou ao zerar.' },
    { name: 'paused', type: 'boolean', default: 'false', description: 'Para o relógio.' },
  ]),
}
export default doc
