import { Points, Section, Snippet, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  return (
    <>
      <p>
        A biblioteca oficial para React é o pacote <code>antd</code>, sob licença MIT. A versão 6 pede React 18 ou mais novo
        e navegadores modernos, porque usa variáveis CSS.
      </p>

      <Section title="Instalar">
        <Snippet code="npm install antd @ant-design/icons dayjs" />
        <p>Os estilos são gerados em tempo de execução: não há arquivo CSS para importar.</p>
      </Section>

      <Section title="Raiz da aplicação em português">
        <Snippet
          code={`import { App, ConfigProvider } from 'antd'
import ptBR from 'antd/es/locale/pt_BR'
import dayjs from 'dayjs'
import 'dayjs/locale/pt-br'

dayjs.locale('pt-br')

export function Root() {
  return (
    <ConfigProvider locale={ptBR}>
      <App>
        <Pages />
      </App>
    </ConfigProvider>
  )
}`}
        />
        <Points
          items={[
            'ConfigProvider cuida de tema, idioma e onde os popups são montados.',
            <>App entrega <code>message</code>, <code>notification</code> e <code>modal</code> pelo <code>App.useApp()</code>.</>,
            <>Importar do pacote principal já permite remover o que não é usado (<i>tree shaking</i>).</>,
          ]}
        />
      </Section>

      <Section title="Vindo da versão 5">
        <Table
          head={['Antes', 'Agora']}
          rows={[
            [<code>List</code>, <><code>Listy</code> (List está obsoleto)</>],
            [<code>Alert message</code>, <code>Alert title</code>],
            [<code>direction / layout</code>, <><code>orientation</code>, em componentes como Space e Segmented</>],
            [<><code>width</code> do Drawer</>, <code>size</code>],
          ]}
        />
      </Section>

      <Section title="Sem CSS em tempo de execução">
        <Snippet
          code={`import 'antd/dist/antd.css'

<ConfigProvider theme={{ zeroRuntime: true }}>`}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://ant.design/docs/react/getting-started' }

export default page
