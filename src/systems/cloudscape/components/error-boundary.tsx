import Button from '@cloudscape-design/components/button'
import ErrorBoundary, { type ErrorBoundaryProps } from '@cloudscape-design/components/error-boundary'
import { useState } from 'react'
import { propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on } from '../kit'

function Fragile() {
  const [broken, setBroken] = useState(false)
  if (broken) throw new Error('Falha simulada no exemplo')
  return <Button onClick={() => setBroken(true)}>Simular um erro</Button>
}

function Demo({ values }: { values: Values }) {
  const [attempt, setAttempt] = useState(0)
  return (
    <div className="cs-wide">
      <ErrorBoundary
        key={attempt}
        onError={() => {}}
        renderFallback={
          values.custom
            ? () => (
                <div>
                  Não deu para mostrar os gráficos. <Button onClick={() => setAttempt(attempt + 1)}>Recarregar parte</Button>
                </div>
              )
            : undefined
        }
      >
        <Fragile />
      </ErrorBoundary>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [bool('custom', 'Tela de erro própria', false, { prop: 'renderFallback' })],
  Preview: ({ values }) => <Demo key={String(values.custom)} values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Isola <b>erros inesperados</b> de JavaScript: só a parte que falhou dá lugar a uma mensagem, e o resto segue
          funcionando.
        </>
      }
      sections={[
        {
          title: 'Onde colocar',
          good: { caption: 'Um no topo da aplicação e outros em volta de partes próprias.', node: <Demo values={{ custom: true }} /> },
          bad: { caption: 'Não serve para erros previstos, como um campo inválido.', node: <Button disabled>Erro de formulário</Button> },
        },
      ]}
      tips={['Registre o erro em `onError`.', 'Ofereça um caminho para continuar.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['ErrorBoundary'],
      body: [
        '<ErrorBoundary',
        '  onError={({ error }) => console.error(error)}',
        on('custom', v.custom, '  renderFallback={() => <p>Não deu para mostrar os gráficos.</p>}'),
        '>',
        '  <div>Parte que pode falhar</div>',
        '</ErrorBoundary>',
      ],
    }),
  props: propTable<ErrorBoundaryProps>()([
    { name: 'children', type: 'ReactNode', default: '—', description: 'A parte protegida.' },
    { name: 'onError', type: '({ error, errorInfo }) => void', default: '—', description: 'Registro do erro.' },
    { name: 'renderFallback', type: '({ header, description, action }) => ReactNode', default: '—', description: 'Tela própria no lugar da padrão.' },
    { name: 'errorBoundaryId', type: 'string', default: '—', description: 'Identifica qual trecho falhou.' },
    { name: 'suppressNested', type: 'boolean', default: 'false', description: 'Desliga os limites internos.' },
    { name: 'suppressible', type: 'boolean', default: 'false', description: 'Pode ser desligado por um limite de fora.' },
    { name: 'i18nStrings', type: '{ headerText; descriptionText; refreshActionText }', default: '—', description: 'Textos; o I18nProvider já traz.' },
  ]),
}

export default doc
