import { Button, InlineLoading, type InlineLoadingProps } from '@carbon/react'
import { useEffect, useState } from 'react'
import { jsx, propTable, str } from '../../code'
import { choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

function Flow() {
  const [status, setStatus] = useState<'idle' | 'active' | 'finished'>('idle')
  useEffect(() => {
    if (status === 'idle') return
    const t = setTimeout(() => setStatus(status === 'active' ? 'finished' : 'idle'), 1600)
    return () => clearTimeout(t)
  }, [status])
  if (status === 'idle') return <Button size="md" onClick={() => setStatus('active')}>Salvar</Button>
  return <InlineLoading status={status} description={status === 'active' ? 'Salvando…' : 'Salvo'} />
}

const doc: ComponentDoc = {
  controls: [
    choice('status', 'Estado', 'active', [['inactive', 'Parado'], ['active', 'Em andamento'], ['finished', 'Concluído'], ['error', 'Falhou']]),
    txt('description', 'Texto', 'Salvando…'),
  ],
  Preview: ({ values }) => <div><InlineLoading status={values.status as InlineLoadingProps['status']} description={String(values.description)} /></div>,
  Usage: () => (
    <Usage
      intro="Estado de uma ação pontual, no lugar onde ela foi pedida: salvar, enviar, excluir."
      sections={[
        {
          title: 'No lugar do botão',
          good: { caption: 'Clique: o botão dá lugar ao andamento e ao resultado.', node: <Flow /> },
          bad: { caption: 'Bloquear a tela inteira para uma ação pequena é demais.', node: <span>Loading com overlay ao salvar um campo</span> },
        },
      ]}
    />
  ),
  code: (v) => example({ imports: ['InlineLoading'], body: jsx('InlineLoading', [str('status', v.status, 'active'), str('description', v.description)]) }),
  props: propTable<InlineLoadingProps>()([
    { name: 'status', type: "'inactive' | 'active' | 'finished' | 'error'", default: "'active'", description: 'Estado mostrado.' },
    { name: 'description', type: 'ReactNode', default: '—', description: 'Texto ao lado.' },
    { name: 'onSuccess', type: '() => void', default: '—', description: 'Chamado depois de concluir.' },
    { name: 'successDelay', type: 'number', default: '1500', description: 'Espera antes de onSuccess, em ms.' },
    { name: 'iconDescription', type: 'string', default: '—', description: 'Nome do ícone para leitores de tela.' },
  ]),
}
export default doc
