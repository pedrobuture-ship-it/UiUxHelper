import { AriaStatus, Button, Text } from '@primer/react'
import { useState, type ComponentProps } from 'react'
import { line, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

function Demo({ values }: { values: Values }) {
  const [count, setCount] = useState(0)
  return (
    <>
      <Button onClick={() => setCount(count + 1)}>Buscar de novo</Button>
      {values.hidden ? <Text size="small">O aviso está escondido da tela, mas é anunciado.</Text> : null}
      <AriaStatus hidden={values.hidden as boolean}>{count ? `${count * 3} resultados encontrados` : 'Nenhuma busca ainda'}</AriaStatus>
    </>
  )
}

const doc: ComponentDoc = {
  controls: [bool('hidden', 'Esconder da tela', false)],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="Anuncia a leitores de tela uma mudança de conteúdo, sem tirar o foco de onde está." tips={['Para resultados de busca, salvamento e outros retornos que não são urgentes.', 'Teste com um leitor de tela ligado: visualmente nada muda.']} />,
  code: (v) =>
    example({
      imports: ['AriaStatus'],
      body: [line(`<AriaStatus${v.hidden ? ' hidden' : ''}>3 resultados encontrados</AriaStatus>`, 'hidden')],
    }),
  props: propTable<ComponentProps<typeof AriaStatus>>()([
    { name: 'announceOnShow', type: 'boolean', default: 'false', description: 'Anuncia já ao aparecer.' },
    { name: 'hidden', type: 'boolean', default: 'false', description: 'Só para leitores de tela.' },
    { name: 'delayMs', type: 'number', default: '—', description: 'Atraso do anúncio.' },
  ]),
}
export default doc
