import { theme } from 'antd'
import { useState } from 'react'
import { Cards, Range, Section, Segmented, Snippet, Table } from '../../page'
import type { PageDoc } from '../../types'

const colors = { '#1677ff': 'Azul', '#13a679': 'Verde', '#722ed1': 'Roxo', '#d4380d': 'Laranja' }
const algorithms = { default: theme.defaultAlgorithm, dark: theme.darkAlgorithm, compact: theme.compactAlgorithm }
type Algorithm = keyof typeof algorithms

const derived = ['colorPrimary', 'colorPrimaryHover', 'colorPrimaryActive', 'colorPrimaryBg', 'colorBgContainer', 'borderRadiusSM', 'borderRadius', 'borderRadiusLG', 'controlHeight', 'fontSize'] as const

function Page() {
  const [primary, setPrimary] = useState('#1677ff')
  const [radius, setRadius] = useState(6)
  const [algorithm, setAlgorithm] = useState<Algorithm>('default')
  const tokens = theme.getDesignToken({ algorithm: algorithms[algorithm], token: { colorPrimary: primary, borderRadius: radius } })

  return (
    <>
      <p>
        Todo o visual sai de <b>design tokens</b>. Muda-se um valor de origem e o sistema recalcula os demais, sem escrever
        CSS por cima dos componentes.
      </p>

      <Section title="Três camadas">
        <Cards
          items={[
            { title: 'Seed', text: 'A intenção: cor principal, canto, fonte. São poucos.' },
            { title: 'Map', text: 'Gradações calculadas pelo algoritmo a partir das seeds.' },
            { title: 'Alias', text: 'Nomes de uso, como a cor de um contêiner, apontando para os anteriores.' },
          ]}
        />
      </Section>

      <Section title="Experimente">
        <Segmented label="Cor principal (seed)" value={primary} options={Object.entries(colors)} onChange={setPrimary} />
        <Range label="Canto (seed)" value={radius} min={0} max={16} unit="px" onChange={setRadius} />
        <Segmented<Algorithm> label="Algoritmo" value={algorithm} options={[['default', 'Claro'], ['dark', 'Escuro'], ['compact', 'Compacto']]} onChange={setAlgorithm} />
        <Table
          head={['Token', 'Valor calculado', '']}
          rows={derived.map((name) => {
            const value = tokens[name]
            const isColor = typeof value === 'string'
            return [
              <code>{name}</code>,
              <code>{value}</code>,
              isColor ? <span style={{ display: 'inline-block', width: 28, height: 16, background: value, border: '1px solid var(--colorNeutralStroke1)', borderRadius: 4 }} /> : '',
            ]
          })}
        />
      </Section>

      <Section title="No código">
        <Snippet
          code={`import { ConfigProvider, theme } from 'antd'

<ConfigProvider theme={{ algorithm: theme.darkAlgorithm, token: { colorPrimary: '${primary}', borderRadius: ${radius} } }}>
  <App />
</ConfigProvider>

// dentro de um componente
const { token } = theme.useToken()`}
        />
        <p>
          Cada componente ainda aceita ajuste próprio em <code>theme.components</code>. Na versão 6 os tokens viram
          variáveis CSS por padrão.
        </p>
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://ant.design/docs/react/customize-theme' }

export default page
