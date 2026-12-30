import { Cards, Points, Section, Snippet } from '../../page'
import type { PageDoc } from '../../types'

const install = 'npm install tdesign-react tdesign-icons-react'

const app = `import { Button } from 'tdesign-react'
import { AddIcon } from 'tdesign-icons-react'
import 'tdesign-react/es/style/index.css'

export function App() {
  return (
    <Button theme="primary" icon={<AddIcon />}>
      Novo item
    </Button>
  )
}`

const react19 = `// uma vez, antes de usar MessagePlugin, DialogPlugin e outros
import 'tdesign-react/es/_util/react-19-adapter'`

const config = `import { ConfigProvider } from 'tdesign-react'

// textos internos dos componentes (o pacote não traz português)
const globalConfig = {
  pagination: { itemsPerPage: '{size} por página', jumpTo: 'Ir para' },
  select: { empty: 'Sem dados', placeholder: 'Selecione' },
}

export function App() {
  return (
    <ConfigProvider globalConfig={globalConfig}>
      {/* sua aplicação */}
    </ConfigProvider>
  )
}`

function Page() {
  return (
    <>
      <p>
        Esta pasta usa o <b>TDesign React</b> para computador (<code>tdesign-react</code>), com os ícones de{' '}
        <code>tdesign-icons-react</code>. Os dois têm licença MIT.
      </p>

      <Section title="Instalar">
        <Snippet code={install} />
        <Snippet code={app} />
        <p>Os componentes importam o próprio CSS; a folha comum traz os tokens.</p>
      </Section>

      <Section title="React 19">
        <p>A documentação pede a versão 1.13.0 ou mais nova e um adaptador.</p>
        <Snippet code={react19} />
      </Section>

      <Section title="Idioma">
        <Snippet code={config} />
      </Section>

      <Section title="Outras bibliotecas">
        <Cards
          items={[
            { title: 'Vue', text: 'tdesign-vue-next (Vue 3) e tdesign-vue (Vue 2).' },
            { title: 'Celular', text: 'Bibliotecas para Vue, React, Flutter, uni-app e mini programas do WeChat.' },
            { title: 'Projetos iniciais', text: 'Modelos prontos (Starter) para Vue e React, com linha de comando.' },
          ]}
        />
        <Points items={['Nada disso, fora o React para computador, está reproduzido aqui.']} />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://tdesign.tencent.com/react/getting-started' }

export default page
