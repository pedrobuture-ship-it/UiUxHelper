import { useState } from 'react'
import { Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'

const grids = {
  Celular: { columns: 4, gutter: 16, margin: 8 },
  Tablet: { columns: 8, gutter: 24, margin: 40 },
  Desktop: { columns: 12, gutter: 24, margin: 40 },
  TV: { columns: 12, gutter: 40, margin: 40 },
}
type Screen = keyof typeof grids

function Page() {
  const [screen, setScreen] = useState<Screen>('Desktop')
  const grid = grids[screen]

  return (
    <>
      <p>
        A grade tem <b>4, 8 ou 12 colunas</b>, conforme a largura. Medidas em múltiplos de 8 mantêm a proporção entre telas.
      </p>

      <Section title="Experimente">
        <Segmented label="Tela" value={screen} options={Object.keys(grids) as Screen[]} onChange={setScreen} />
        {/* Margens e medianizes em escala reduzida, para caberem na janela. */}
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${grid.columns}, 1fr)`, gap: grid.gutter / 4, paddingInline: grid.margin / 4, border: '1px solid var(--colorNeutralStroke1)' }}>
          {Array.from({ length: grid.columns }, (_, i) => (
            <div key={i} style={{ height: 90, background: 'var(--colorNeutralBackground3)', textAlign: 'center', fontSize: 11 }}>
              {i + 1}
            </div>
          ))}
        </div>
        <p>
          {grid.columns} colunas, {grid.gutter}px entre elas e {grid.margin}px de margem.
        </p>
      </Section>

      <Section title="Pontos de quebra">
        <Table
          head={['Dispositivo', 'A partir de', 'Colunas', 'Classe']}
          rows={[
            ['Celular em pé', '0', '4', <code>col-*</code>],
            ['Celular deitado / tablet em pé', '576px', '8', <code>col-sm-*</code>],
            ['Tablet deitado', '992px', '8', <code>col-md-*</code>],
            ['Desktop', '1280px', '12', <code>col-lg-*</code>],
            ['TV', '1600px', '12', <code>col-xl-*</code>],
          ]}
        />
      </Section>

      <Section title="Saiba">
        <Points
          items={[
            'No celular, prefira grade fluida (100% da largura).',
            'No CSS do pacote, a classe col-* continua contando em 12, mesmo nas telas pequenas.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.gov.br/ds/fundamentos-visuais/grid' }

export default page
