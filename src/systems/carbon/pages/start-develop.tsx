import { Points, Section, Snippet, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  return (
    <>
      <p>O pacote principal para React é o <code>@carbon/react</code>: componentes, estilos e ícones. Ele precisa de um empacotador, como Vite ou Next.js, e de Sass.</p>

      <Section title="1. Instalar">
        <Snippet code={'npm install @carbon/react\nnpm install -D sass-embedded'} />
        <p>
          Os pacotes <code>@carbon/*</code> enviam dados de uso à IBM num script que roda na instalação. Para
          desligar, defina a variável antes:
        </p>
        <Snippet code="IBM_TELEMETRY_DISABLED=true npm install @carbon/react" />
      </Section>

      <Section title="2. Estilos">
        <p>Importe tudo, ou só o que usar:</p>
        <Snippet code={"// styles.scss\n@use '@carbon/react';\n\n// ou um componente só\n@use '@carbon/react/scss/components/button';"} />
      </Section>

      <Section title="3. Usar">
        <Snippet code={"import { Button } from '@carbon/react'\nimport { Add } from '@carbon/react/icons'\nimport './styles.scss'\n\nexport function App() {\n  return <Button renderIcon={Add}>Novo projeto</Button>\n}"} />
      </Section>

      <Section title="4. Tema">
        <Snippet code={"// o padrão é white; para começar escuro:\n@use '@carbon/react/scss/themes';\n@use '@carbon/react/scss/theme' with (\n  $theme: themes.$g100\n);"} />
      </Section>

      <Section title="Outras plataformas">
        <Table
          head={['Plataforma', 'Quem mantém']}
          rows={[['React', 'Time do Carbon'], ['Web Components', 'Time do Carbon'], ['Angular, Vue, Svelte', 'Comunidade']]}
        />
      </Section>

      <Section title="Para aprender">
        <Points items={['Há tutoriais oficiais de React (com Next.js) e de Web Components.', 'O Storybook mostra cada componente com as props.', 'Dúvidas e defeitos vão para as issues do repositório.']} />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.carbondesignsystem.com/getting-started/developing/carbon-core/react' }
export default page
