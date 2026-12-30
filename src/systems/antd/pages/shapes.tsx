import { theme } from 'antd'
import { useState } from 'react'
import { Points, Range, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

const radii = [
  ['borderRadiusXS', 'Detalhes minúsculos'],
  ['borderRadiusSM', 'Componentes pequenos'],
  ['borderRadius', 'Botões e campos'],
  ['borderRadiusLG', 'Cartões e diálogos'],
] as const

function Page() {
  const { token } = theme.useToken()
  const [seed, setSeed] = useState(6)
  const derived = theme.getDesignToken({ token: { borderRadius: seed } })

  return (
    <>
      <p>
        Cantos levemente arredondados e linhas de <b>1px</b>. Todos os raios derivam de um só valor de origem.
      </p>

      <Section title="Um valor muda todos">
        <Range label="borderRadius (seed)" value={seed} min={0} max={16} unit="px" onChange={setSeed} />
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
          {radii.map(([name, use]) => (
            <div key={name} style={{ textAlign: 'center' }}>
              <div style={{ width: 96, height: 64, margin: '0 auto 6px', border: `${token.lineWidth}px solid ${token.colorPrimary}`, background: token.colorPrimaryBg, borderRadius: derived[name] }} />
              <code>{derived[name]}px</code>
              <div>{use}</div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Tokens">
        <Table
          head={['Token', 'Valor atual']}
          rows={[...radii.map(([name]) => [<code>{name}</code>, `${token[name]}px`]), [<code>lineWidth</code>, `${token.lineWidth}px`]]}
        />
        <Points items={['A borda neutra é colorBorder nos campos e colorBorderSecondary nas divisões.', 'Os usos ao lado de cada raio são uma leitura comum: confira o token do componente.']} />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://ant.design/docs/react/customize-theme' }

export default page
