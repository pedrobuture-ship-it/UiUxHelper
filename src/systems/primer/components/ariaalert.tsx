import { AriaAlert, Button } from '@primer/react'
import { useState, type ComponentProps } from 'react'
import { line, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

function Demo({ values }: { values: Values }) {
  const [failed, setFailed] = useState(false)
  return (
    <>
      <Button onClick={() => setFailed(!failed)}>{failed ? 'Limpar' : 'Simular falha'}</Button>
      {failed && (
        <AriaAlert hidden={values.hidden as boolean} style={{ color: 'var(--fgColor-danger)' }}>
          A conexão caiu. Nada foi salvo.
        </AriaAlert>
      )}
    </>
  )
}

const doc: ComponentDoc = {
  controls: [bool('hidden', 'Esconder da tela', false)],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="Anuncia na hora, interrompendo o leitor de tela. Só para o que não pode esperar." tips={['Erros que impedem a tarefa.', 'Para o restante, use AriaStatus: interromper demais atrapalha.']} />,
  code: (v) =>
    example({
      imports: ['AriaAlert'],
      body: [line(`<AriaAlert${v.hidden ? ' hidden' : ''}>A conexão caiu.</AriaAlert>`, 'hidden')],
    }),
  props: propTable<ComponentProps<typeof AriaAlert>>()([
    { name: 'announceOnShow', type: 'boolean', default: 'true', description: 'Anuncia ao aparecer.' },
    { name: 'hidden', type: 'boolean', default: 'false', description: 'Só para leitores de tela.' },
  ]),
}
export default doc
