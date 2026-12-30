import { theme } from 'antd'
import { Cards, Points, Section, Snippet, Table } from '../../page'
import type { PageDoc } from '../../types'

const names = ['colorBgLayout', 'colorBgContainer', 'colorBgElevated', 'colorText', 'colorTextSecondary', 'colorBorder', 'colorPrimary', 'colorError'] as const

function Page() {
  const light = theme.getDesignToken()
  const dark = theme.getDesignToken({ algorithm: theme.darkAlgorithm })
  const swatch = (value: string, background: string) => (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
      <span style={{ display: 'inline-block', padding: 3, background, borderRadius: 4 }}>
        <span style={{ display: 'block', width: 28, height: 14, background: value }} />
      </span>
      <code>{value}</code>
    </span>
  )

  return (
    <>
      <p>
        O tema escuro troca todos os tons pelo <b>algoritmo</b> <code>darkAlgorithm</code>. É indicado para ambientes com
        pouca luz e para destacar conteúdo.
      </p>

      <Section title="Dois cuidados">
        <Cards
          items={[
            { title: 'Conforto', text: 'Evite contrastes extremos, que cansam no uso prolongado.' },
            { title: 'Mesma informação', text: 'O conteúdo e a hierarquia são os mesmos do tema claro.' },
          ]}
        />
      </Section>

      <Section title="Claro e escuro, lado a lado">
        <Table
          head={['Token', 'Claro', 'Escuro']}
          rows={names.map((name) => [<code>{name}</code>, swatch(light[name], light.colorBgContainer), swatch(dark[name], dark.colorBgContainer)])}
        />
      </Section>

      <Section title="Ligar">
        <Snippet
          code={`import { ConfigProvider, theme } from 'antd'

<ConfigProvider theme={{ algorithm: theme.darkAlgorithm }}>
  <App />
</ConfigProvider>`}
        />
        <Points
          items={[
            'O fundo da sua página, fora dos componentes, continua por sua conta: use colorBgLayout.',
            'Imagens, gráficos e cores fixas no seu CSS não mudam sozinhos.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://ant.design/docs/spec/dark' }

export default page
