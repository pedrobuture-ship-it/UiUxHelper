import { Points, Section, Snippet, Table } from '../../page'
import type { PageDoc } from '../../types'

const install = 'npm install @primer/react @primer/primitives react react-dom'

const setup = `import '@primer/primitives/dist/css/functional/themes/light.css'
import '@primer/primitives/dist/css/functional/themes/dark.css'
import { BaseStyles, ThemeProvider } from '@primer/react'

export function Root() {
  return (
    <ThemeProvider colorMode="auto">
      <BaseStyles>
        <App />
      </BaseStyles>
    </ThemeProvider>
  )
}`

const usage = `import { Button } from '@primer/react'
import { PlusIcon } from '@primer/octicons-react'

export function NovoRepositorio() {
  return <Button variant="primary" leadingVisual={PlusIcon}>Novo repositório</Button>
}`

function Page() {
  return (
    <>
      <p>
        Primer React é a biblioteca de componentes; os <b>primitivos</b> trazem os tokens e os temas em CSS. Os dois são
        software livre, com licença MIT.
      </p>

      <Section title="1. Instalar">
        <Snippet code={install} />
      </Section>
      <Section title="2. Envolver a aplicação">
        <Snippet code={setup} />
        <Points
          items={[
            'Importe o CSS de cada tema que for usar.',
            'BaseStyles define cor, fonte e altura de linha.',
            'O bundler precisa aceitar import de CSS (o Vite já aceita).',
          ]}
        />
      </Section>
      <Section title="3. Usar">
        <Snippet code={usage} />
      </Section>

      <Section title="Pontos de entrada">
        <Table
          head={['Import', 'O que tem']}
          rows={[
            [<code>@primer/react</code>, 'Componentes estáveis.'],
            [<code>@primer/react/experimental</code>, 'Ainda podem mudar.'],
            [<code>@primer/react/deprecated</code>, 'Antigos, a caminho da saída.'],
            [<code>@primer/octicons-react</code>, 'Ícones.'],
          ]}
        />
        <p>Funciona nas versões atuais de Chrome, Firefox, Safari e Edge, além do Firefox ESR.</p>
      </Section>
    </>
  )
}

export default { Page, source: 'https://primer.style/product/getting-started/react/' } satisfies PageDoc
