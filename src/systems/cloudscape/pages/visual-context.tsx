import Alert from '@cloudscape-design/components/alert'
import Button from '@cloudscape-design/components/button'
import Flashbar from '@cloudscape-design/components/flashbar'
import TopNavigation from '@cloudscape-design/components/top-navigation'
import { useState } from 'react'
import { Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'

const contexts = ['Barra superior', 'Flashbar', 'Alert'] as const
type Context = (typeof contexts)[number]

function Page() {
  const [context, setContext] = useState<Context>('Barra superior')

  return (
    <>
      <p>
        Um contexto visual é uma <b>área com aparência própria</b>: o mesmo componente ganha outros valores de token conforme o
        lugar onde está. Modos valem para a página inteira; contextos, para uma parte.
      </p>

      <Section title="Veja o mesmo botão">
        <Segmented label="Dentro de" value={context} options={[...contexts]} onChange={setContext} />
        <div className="demo" onClickCapture={(e) => (e.target as Element).closest('a') && e.preventDefault()}>
          {context === 'Barra superior' && <TopNavigation identity={{ href: '#', title: 'Filas' }} utilities={[{ type: 'button', text: 'Documentação', href: '#' }]} />}
          {context === 'Flashbar' && <Flashbar items={[{ id: 'a', type: 'success', content: 'Fila criada.', action: <Button>Ver fila</Button> }]} />}
          {context === 'Alert' && (
            <Alert type="warning" action={<Button>Ver fila</Button>}>
              A fila está quase cheia.
            </Alert>
          )}
        </div>
        <p>
          Sozinho, o botão fica assim: <Button>Ver fila</Button>
        </p>
      </Section>

      <Section title="Contextos do sistema">
        <Table
          head={['Onde', 'Por quê']}
          rows={[
            ['Barra superior', 'Fundo próprio nos dois modos.'],
            ['Cabeçalho de página', 'Pode ser escuro mesmo no modo claro.'],
            ['Flashbar', 'Fundo cheio de cor, que pede texto e botões com contraste.'],
            ['Alert', 'Fundo colorido por tipo; os botões não podem competir com ele.'],
            ['App layout toolbar', 'Fundo de página próprio, herdado pelo conteúdo.'],
          ]}
        />
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'Só componentes específicos usam contextos; não dá para criar novos nem aplicá-los em outras áreas.',
            'Os contextos são temados à parte.',
            'Componentes próprios dentro deles herdam os valores do contexto: confira a aparência.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://cloudscape.design/foundation/visual-foundation/visual-context/' }

export default page
