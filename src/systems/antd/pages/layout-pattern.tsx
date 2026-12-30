import { Col, Row, theme } from 'antd'
import { useState } from 'react'
import { Cards, Points, Range, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

const breakpoints = [
  ['xs', 'screenXS'],
  ['sm', 'screenSM'],
  ['md', 'screenMD'],
  ['lg', 'screenLG'],
  ['xl', 'screenXL'],
  ['xxl', 'screenXXL'],
  ['xxxl', 'screenXXXL'],
] as const

function Page() {
  const { token } = theme.useToken()
  const [span, setSpan] = useState(8)
  const [gutter, setGutter] = useState(16)
  const block = { background: token.colorPrimaryBg, border: `1px solid ${token.colorPrimaryBorder}`, borderRadius: token.borderRadiusSM, padding: 8, textAlign: 'center' as const }

  return (
    <>
      <p>
        O leiaute usa uma <b>grade de 24 colunas</b>: as colunas esticam com a tela e o espaço entre elas fica fixo.
      </p>

      <Section title="Grade">
        <Range label="Largura de cada bloco (colunas)" value={span} min={4} max={24} step={2} onChange={setSpan} />
        <Range label="Calha" value={gutter} min={0} max={48} step={8} unit="px" onChange={setGutter} />
        {/* A calha é margem negativa no Row: o recuo igual impede a rolagem lateral da página. */}
        <div style={{ paddingInline: gutter / 2 }}>
          <Row gutter={[gutter, gutter]}>
            {Array.from({ length: 6 }, (_, i) => (
              <Col key={i} span={span}>
                <div style={block}>{span}</div>
              </Col>
            ))}
          </Row>
        </div>
      </Section>

      <Section title="Cortes de tela">
        <Table head={['Nome', 'Token', 'A partir de']} rows={breakpoints.map(([name, key]) => [<code>{name}</code>, <code>{key}</code>, `${token[key]}px`])} />
        <p>
          No componente <code>Col</code>, <code>xs</code> vale para qualquer largura abaixo do corte <code>sm</code>.
        </p>
      </Section>

      <Section title="Duas adaptações típicas">
        <Cards
          items={[
            { title: 'Lado a lado', text: 'Navegação lateral fixa e área de trabalho que se ajusta.' },
            { title: 'Em cima e embaixo', text: 'Margens laterais com um mínimo; atingido o limite, o conteúdo central encolhe.' },
          ]}
        />
        <Points
          items={[
            'Combine uma largura de prancheta no time; a equipe do Ant Design usa 1440px.',
            'Ao entregar o desenho, diga quais áreas esticam, a calha e o número de colunas.',
            'Prefira números pares.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://ant.design/docs/spec/layout' }

export default page
