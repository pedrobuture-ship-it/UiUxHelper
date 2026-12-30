import { Card, Space, theme } from 'antd'
import { useState } from 'react'
import { Copy, Points, Range, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

const scale = ['sizeXXS', 'sizeXS', 'sizeSM', 'size', 'sizeMD', 'sizeLG', 'sizeXL', 'sizeXXL'] as const

function Page() {
  const { token } = theme.useToken()
  const compact = theme.getDesignToken({ algorithm: theme.compactAlgorithm })
  const [gap, setGap] = useState(16)

  return (
    <>
      <p>
        Os tokens de espaço partem de uma unidade de <b>4px</b>; a grade de desenho trabalha em múltiplos de <b>8px</b>. A
        distância diz o que anda junto.
      </p>

      <Section title="Escala">
        <p>Clique para copiar o token.</p>
        <div className="stack" style={{ gap: 2 }}>
          {scale.map((name) => (
            <Copy key={name} text={`token.${name}`} className="bar">
              <code style={{ width: 80 }}>{name}</code>
              <code style={{ width: 44 }}>{token[name]}px</code>
              <span style={{ width: token[name], height: 10, background: token.colorPrimary, borderRadius: 2 }} />
            </Copy>
          ))}
        </div>
      </Section>

      <Section title="Experimente">
        <Range label="Espaço entre os cartões" value={gap} min={8} max={40} step={8} unit="px" onChange={setGap} />
        <Space size={gap} wrap>
          {['Um', 'Dois', 'Três'].map((n) => (
            <Card key={n} size="small">
              {n}
            </Card>
          ))}
        </Space>
      </Section>

      <Section title="Modo compacto">
        <Table head={['Token', 'Padrão', 'Compacto']} rows={(['padding', 'margin', 'controlHeight', 'fontSize'] as const).map((n) => [<code>{n}</code>, `${token[n]}px`, `${compact[n]}px`])} />
        <Points items={['Na vertical, o desenho usa 8 + 8 × n entre blocos.', 'Na horizontal, a grade de 24 colunas distribui o conteúdo.']} />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://ant.design/docs/spec/proximity' }

export default page
