import { useStyletron } from 'baseui'
import { useState } from 'react'
import { Copy, Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'

const gaps = ['scale200', 'scale400', 'scale600', 'scale800', 'scale1000'] as const

function Page() {
  const [, theme] = useStyletron()
  const [gap, setGap] = useState<(typeof gaps)[number]>('scale600')
  const sizing = theme.sizing as unknown as Record<string, string>

  return (
    <>
      <p>
        Espaços e tamanhos saem de uma escala só. Os passos são curtos no começo, para ajustes finos, e largos no fim, para
        separar seções.
      </p>

      <Section title="Escala">
        <p>Clique para copiar.</p>
        <div className="stack">
          {Object.entries(sizing).map(([name, value]) => (
            <div key={name} className="lane">
              <Copy text={`theme.sizing.${name}`} className="bar">
                <code>{name}</code>
                <small>{value}</small>
              </Copy>
              <div style={{ background: 'none' }}>
                <span style={{ display: 'block', width: value, maxWidth: '100%', height: 12, borderRadius: 2, background: 'var(--colorBrandBackground)' }} />
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Sinta a diferença">
        <Segmented label="Vão" value={gap} options={gaps.map((g): [typeof g, string] => [g, sizing[g]])} onChange={setGap} />
        <div className="info" style={{ gap: sizing[gap], padding: sizing[gap] }}>
          <strong>Aeroporto de Recife</strong>
          <span>Ontem, 18:20</span>
          <span>R$ 42,90 no cartão</span>
        </div>
      </Section>

      <Section title="Por onde começar">
        <Table
          head={['Entre', 'Sugestão']}
          rows={[
            ['Ícone e texto', <><code>scale200</code> a <code>scale300</code></>],
            ['Itens de um grupo', <><code>scale400</code> a <code>scale600</code></>],
            ['Dentro de um cartão', <><code>scale600</code> a <code>scale800</code></>],
            ['Seções da página', <><code>scale1200</code> ou mais</>],
          ]}
        />
        <p>Os valores são da biblioteca; esta tabela é uma sugestão nossa para começar.</p>
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'O nome não diz os pixels: scale600 são 16 px. Vale decorar esse e contar a partir dele.',
            <>O Block aceita o nome direto: <code>{'<Block padding="scale600">'}</code>.</>,
            'Itens relacionados ficam mais perto entre si do que do resto.',
          ]}
        />
      </Section>
    </>
  )
}

const doc: PageDoc = { Page, source: 'https://baseweb.design/guides/theming/' }
export default doc
