import { useState } from 'react'
import { Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Wireframe } from '../shell'

const kinds = {
  'App layout': { bar: ['Trilha', 'Avisos'], side: 'Navegação', main: 'Conteúdo e painéis', text: 'Para produtos de consulta, com menos interação, como os que usam cabeçalhos de destaque.' },
  'App layout toolbar': { bar: ['Menu', 'Trilha', 'Botões de painéis'], side: 'Navegação', main: 'Conteúdo e painéis', text: 'Para trabalho intenso, com muitas ferramentas e densidade alta.' },
  'Content layout': { bar: ['Avisos', 'Trilha', 'Cabeçalho'], side: undefined, main: 'Conteúdo', text: 'Para telas expressivas, com cabeçalho estilizado ou conteúdo centralizado.' },
}
type Kind = keyof typeof kinds

function Page() {
  const [kind, setKind] = useState<Kind>('App layout')
  const current = kinds[kind]

  return (
    <>
      <p>
        O leiaute organiza o conteúdo para que o mais importante apareça primeiro. Há peças para três níveis: <b>aplicação,
        página e seção</b>.
      </p>

      <Section title="Regiões">
        <Segmented label="Leiaute" value={kind} options={Object.keys(kinds) as Kind[]} onChange={setKind} />
        <div className="demo">
          <Wireframe bar={current.bar} side={current.side} main={current.main} />
        </div>
        <p>{current.text}</p>
        <p>Use um só tipo de App layout em todo o produto.</p>
      </Section>

      <Section title="Peças por nível">
        <Table
          head={['Nível', 'Componentes']}
          rows={[
            ['Aplicação', 'App layout, App layout toolbar'],
            ['Página', 'Content layout, Grid, Column layout'],
            ['Seção', 'Container, Space between, Box, Expandable section'],
          ]}
        />
      </Section>

      <Section title="Navegação lateral">
        <Points items={['Recolhível.', 'Pode virar uma faixa de ícones, que libera espaço e mantém os destinos principais à mão.']} />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://cloudscape.design/foundation/visual-foundation/layout/' }

export default page
