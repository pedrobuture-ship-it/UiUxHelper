import { Button, ProgressIndicator, ProgressStep, type ProgressIndicatorProps } from '@carbon/react'
import { useState } from 'react'
import { flag, jsx, line, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const steps = ['Cadastro', 'Endereço', 'Pagamento', 'Revisão']

function Demo({ values }: { values: Values }) {
  const [current, setCurrent] = useState(1)
  return (
    <div className="stack" style={{ gap: 20, alignItems: values.vertical ? 'center' : 'stretch', width: values.vertical ? undefined : '100%', maxWidth: 560, textAlign: 'left' }}>
      <ProgressIndicator currentIndex={current} vertical={values.vertical as boolean} spaceEqually={values.spaceEqually as boolean} onChange={values.clickable ? setCurrent : undefined}>
        {steps.map((s, i) => (
          <ProgressStep key={s} label={s} invalid={(values.invalid as boolean) && i === 0} />
        ))}
      </ProgressIndicator>
      <div className="row">
        <Button size="sm" kind="secondary" disabled={current === 0} onClick={() => setCurrent((c) => c - 1)}>Voltar</Button>
        <Button size="sm" disabled={current === steps.length} onClick={() => setCurrent((c) => c + 1)}>Avançar</Button>
      </div>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('vertical', 'Vertical'),
    bool('spaceEqually', 'Ocupar a largura'),
    bool('clickable', 'Clicar para voltar', true, { prop: 'onChange' }),
    bool('invalid', 'Erro no 1º passo', false, { prop: 'invalid' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="É o stepper do Carbon: mostra em que passo a pessoa está num processo linear." tips={['Use de 3 a 6 passos.', 'Só faz sentido quando a ordem é obrigatória; do contrário, use abas.', 'Na horizontal em telas estreitas os rótulos são cortados: use vertical.']} />,
  code: (v) => example({ imports: ['ProgressIndicator', 'ProgressStep'], body: jsx('ProgressIndicator', [{ text: 'currentIndex={1}' }, flag('vertical', v.vertical), flag('spaceEqually', v.spaceEqually), v.clickable ? { key: 'clickable', text: 'onChange={(i) => irPara(i)}' } : false], steps.map((s, i) => line(`<ProgressStep label="${s}"${v.invalid && i === 0 ? ' invalid' : ''} />`, i === 0 ? 'invalid' : undefined))), setup: v.clickable ? [{ text: 'const irPara = (i: number) => console.log(i)' }] : [] }),
  props: propTable<ProgressIndicatorProps>()([
    { name: 'currentIndex', type: 'number', default: '0', description: 'Passo atual.' },
    { name: 'vertical', type: 'boolean', default: 'false', description: 'Em coluna.' },
    { name: 'spaceEqually', type: 'boolean', default: 'false', description: 'Distribui os passos.' },
    { name: 'onChange', type: '(index: number) => void', default: '—', description: 'Torna os passos clicáveis.' },
  ]),
}
export default doc
