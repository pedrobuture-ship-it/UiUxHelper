import ColumnLayout from '@cloudscape-design/components/column-layout'
import Container from '@cloudscape-design/components/container'
import { useState } from 'react'
import { Points, Range, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

/** Limites do pacote de componentes, em px de largura do contêiner. */
const breakpoints = [
  ['default', 0],
  ['xxs', 465],
  ['xs', 688],
  ['s', 912],
  ['m', 1120],
  ['l', 1320],
  ['xl', 1840],
] as const

function Page() {
  const [width, setWidth] = useState(520)
  const active = [...breakpoints].reverse().find(([, min]) => width >= min)![0]

  return (
    <>
      <p>
        Os componentes reagem à <b>largura do contêiner onde estão</b>, não só à da janela. Planeje o conteúdo fluido, sem
        desenhar para aparelhos específicos.
      </p>

      <Section title="Experimente">
        <Range label="Largura do contêiner" value={width} min={320} max={900} step={10} unit="px" onChange={setWidth} />
        <div className="demo" style={{ width, maxWidth: '100%' }}>
          <ColumnLayout columns={4} minColumnWidth={150}>
            {['Fila', 'Mensagens', 'Consumo', 'Erros'].map((name) => (
              <Container key={name}>{name}</Container>
            ))}
          </ColumnLayout>
        </div>
        <p>
          Faixa em {width}px: <code>{active}</code>.
        </p>
      </Section>

      <Section title="Pontos de quebra">
        <Table head={['Nome', 'A partir de']} rows={breakpoints.map(([name, min]) => [<code>{name}</code>, `${min}px`])} />
      </Section>

      <Section title="Como avaliar">
        <Points
          items={[
            'Reveja o conteúdo a 320px de largura.',
            'Reveja com 400% de zoom no navegador.',
            'Confira se modais, painéis e gavetas não escondem os botões.',
            'Não tire função nem conteúdo das telas menores.',
            'Evite posições fixas e elementos largos que forcem rolagem lateral.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://cloudscape.design/foundation/core-principles/responsive-design/' }

export default page
