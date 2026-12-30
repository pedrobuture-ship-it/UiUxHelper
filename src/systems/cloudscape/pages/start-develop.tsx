import { useState } from 'react'
import { Points, Section, Segmented, Snippet, Table } from '../../page'
import type { PageDoc } from '../../types'

const managers = {
  npm: 'npm install @cloudscape-design/global-styles @cloudscape-design/components',
  pnpm: 'pnpm add @cloudscape-design/global-styles @cloudscape-design/components',
  yarn: 'yarn add @cloudscape-design/global-styles @cloudscape-design/components',
}
type Manager = keyof typeof managers

const code = `import '@cloudscape-design/global-styles/index.css'
import Button from '@cloudscape-design/components/button'

export default function App() {
  return <Button variant="primary">Criar fila</Button>
}`

const packages = [
  ['components', 'Os componentes e seus tipos.'],
  ['global-styles', 'CSS global, com a fonte Open Sans, e funções de modo e densidade.'],
  ['design-tokens', 'Os tokens em vários formatos.'],
  ['collection-hooks', 'Estado de tabelas e cartões: filtro, ordenação, paginação e seleção.'],
  ['board-components', 'Painéis configuráveis.'],
  ['chat-components', 'Peças de conversa com IA.'],
  ['code-view', 'Código com realce de sintaxe.'],
]

function Page() {
  const [manager, setManager] = useState<Manager>('npm')

  return (
    <>
      <p>
        Os componentes são para <b>React</b> e saem no npm sob o escopo <code>@cloudscape-design</code>.
      </p>

      <Section title="Instalar">
        <Segmented label="Gerenciador" value={manager} options={Object.keys(managers) as Manager[]} onChange={setManager} />
        <Snippet code={managers[manager]} />
      </Section>

      <Section title="Primeiro botão">
        <Snippet code={code} />
        <Points
          items={[
            'Importe o CSS global uma única vez.',
            'Importe cada componente pelo próprio caminho, para o pacote final ficar menor.',
            'Os tipos em TypeScript descrevem todas as propriedades.',
          ]}
        />
      </Section>

      <Section title="Pacotes">
        <Table head={['@cloudscape-design/…', 'Para quê']} rows={packages.map(([name, use]) => [<code>{name}</code>, use])} />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://cloudscape.design/get-started/for-developers/using-cloudscape-components/' }

export default page
