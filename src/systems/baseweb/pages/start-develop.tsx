import { Points, Section, Snippet, Table } from '../../page'
import type { PageDoc } from '../../types'

const Page = () => (
  <>
    <p>
      São três pacotes: os componentes e o <b>Styletron</b>, que gera o CSS. Depois, dois provedores no alto do
      aplicativo.
    </p>

    <Section title="1. Instale">
      <Snippet code="npm install baseui styletron-react styletron-engine-monolithic" />
      <p>
        Este site usa o motor <code>styletron-engine-atomic</code>, que cria uma classe por propriedade; os dois
        funcionam com o Base Web.
      </p>
    </Section>

    <Section title="2. Envolva o aplicativo">
      <Snippet
        code={`import { BaseProvider, LightTheme } from 'baseui'
import { Client as Styletron } from 'styletron-engine-monolithic'
import { Provider as StyletronProvider } from 'styletron-react'

const engine = new Styletron()

export function App() {
  return (
    <StyletronProvider value={engine}>
      <BaseProvider theme={LightTheme}>
        <Home />
      </BaseProvider>
    </StyletronProvider>
  )
}`}
      />
    </Section>

    <Section title="3. Use">
      <p>Cada componente tem o seu caminho; importar só o que usa deixa o pacote menor.</p>
      <Snippet
        code={`import { useStyletron } from 'baseui'
import { Button } from 'baseui/button'

function Home() {
  const [css, theme] = useStyletron()
  return (
    <main className={css({ paddingTop: theme.sizing.scale800 })}>
      <Button onClick={() => {}}>Pedir viagem</Button>
    </main>
  )
}`}
      />
    </Section>

    <Section title="Navegadores">
      <Table
        head={['Navegador', 'A partir de']}
        rows={[['Chrome, Edge e Android', '89'], ['Firefox', 'ESR'], ['Safari e iOS', '15']]}
      />
    </Section>

    <Section title="Bom saber">
      <Points
        items={[
          'O BaseProvider acrescenta uma div em volta do conteúdo: conte com ela em layouts de altura total.',
          <>
            No <b>React 19</b>, a versão 18.2 da biblioteca ainda tem arestas: o campo com máscara (<code>MaskedInput</code>)
            quebra, o Datepicker precisa de outro campo interno e o Card pede duas props a mais. Os exemplos deste site já
            trazem a solução.
          </>,
          <>Há um plugin de ESLint, <code>eslint-plugin-baseui</code>, que aponta o que está obsoleto. Mantenha a mesma versão do baseui.</>,
          <>A fonte Uber Move não vem no pacote: sem ela, o texto usa a fonte do sistema.</>,
        ]}
      />
    </Section>
  </>
)

const doc: PageDoc = { Page, source: 'https://baseweb.design/getting-started/setup/' }
export default doc
