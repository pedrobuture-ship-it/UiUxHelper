import { Points, Section, Snippet, Table } from '../../page'
import type { PageDoc } from '../../types'

const app = `import '@patternfly/react-core/dist/styles/base.css'
import { Button } from '@patternfly/react-core'

export default function App() {
  return <Button variant="primary">Salvar</Button>
}`

function Page() {
  return (
    <>
      <p>
        O PatternFly tem uma biblioteca <b>React</b> e outra só de <b>HTML e CSS</b>. A versão 6 aceita React 17, 18 e 19,
        e cobre as duas versões mais novas de Chrome, Firefox, Safari e Edge.
      </p>

      <Section title="Instalar">
        <Snippet code="npm install @patternfly/react-core" />
        <Snippet code={app} />
        <p>
          O CSS de cada componente vem junto com o React. Não importe também a folha completa do pacote{' '}
          <code>@patternfly/patternfly</code>: os estilos ficam duplicados.
        </p>
      </Section>

      <Section title="Pacotes">
        <Table
          head={['Pacote', 'Para quê']}
          rows={[
            [<code>@patternfly/react-core</code>, 'A maior parte dos componentes.'],
            [<code>@patternfly/react-table</code>, 'Tabelas.'],
            [<code>@patternfly/react-icons</code>, 'Ícones como componentes.'],
            [<code>@patternfly/react-charts</code>, 'Gráficos.'],
            [<code>@patternfly/react-code-editor</code>, 'Editor de código.'],
            [<code>@patternfly/react-tokens</code>, 'Os tokens em JavaScript.'],
            [<code>@patternfly/react-styles</code>, 'A ponte entre React e CSS.'],
            [<code>@patternfly/patternfly</code>, 'HTML, CSS e Sass, sem React.'],
          ]}
        />
      </Section>

      <Section title="Bom saber">
        <Points
          items={[
            'Os pacotes andam juntos: confira nas notas de versão quais combinam.',
            'Mudanças que quebram ficam para versões maiores, salvo correções críticas e recursos em beta.',
            'Vários componentes seguem o padrão OUIA, que facilita testes automatizados.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.patternfly.org/get-started/develop' }

export default page
