import { Cards, Points, Section, Snippet } from '../../page'
import type { PageDoc } from '../../types'

const install = 'npm install @govbr-ds/react-components @govbr-ds/core @fortawesome/fontawesome-free@5'

const app = `import '@govbr-ds/core/dist/core.min.css'
import '@fortawesome/fontawesome-free/css/all.min.css'
import { BrButton } from '@govbr-ds/react-components'

export function App() {
  return <BrButton primary>Enviar</BrButton>
}`

function Page() {
  return (
    <>
      <p>
        O site oficial recomenda a biblioteca de <b>Web Components</b> e também oferece HTML, CSS e JavaScript puros no
        pacote <code>@govbr-ds/core</code>. Esta pasta usa os <b>componentes React</b>.
      </p>

      <Section title="Instalar">
        <Snippet code={install} />
        <Snippet code={app} />
      </Section>

      <Section title="Três caminhos">
        <Cards
          items={[
            { title: 'Web Components', text: 'Estilo isolado e uso em qualquer framework.' },
            { title: 'Core (HTML/CSS/JS)', text: 'Marcação com classes br-*; o comportamento é iniciado por JavaScript.' },
            { title: 'React', text: 'Componentes Br*, com as mesmas classes por baixo.' },
          ]}
        />
      </Section>

      <Section title="Atenção">
        <Points
          items={[
            'O CSS do core é global: ele muda h1, links e listas da página inteira.',
            'No React, alguns itens (Cookiebar, Scrim) não têm componente: use a marcação.',
            'A grade responde à largura da tela, não à do contêiner.',
            'Sem importar o Font Awesome 5 os ícones somem.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.gov.br/ds/como-comecar/fluxo-dev' }

export default page
