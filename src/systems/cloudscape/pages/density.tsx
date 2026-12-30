import Container from '@cloudscape-design/components/container'
import Header from '@cloudscape-design/components/header'
import KeyValuePairs from '@cloudscape-design/components/key-value-pairs'
import Table from '@cloudscape-design/components/table'
import { useState } from 'react'
import { Cards, Points, Section, Segmented, Snippet } from '../../page'
import type { PageDoc } from '../../types'
import { instances } from '../data'

const code = `import { applyDensity, Density } from '@cloudscape-design/global-styles'

applyDensity(Density.Compact)`

function Page() {
  const [density, setDensity] = useState<'comfortable' | 'compact'>('comfortable')

  return (
    <>
      <p>
        Densidade é quanta informação se vê no espaço disponível. A <b>confortável</b> é o padrão; a <b>compacta</b> serve a
        telas cheias de dados. Quem escolhe é a pessoa.
      </p>

      <Section title="Compare">
        <Segmented label="Densidade" value={density} options={[['comfortable', 'Confortável'], ['compact', 'Compacta']]} onChange={setDensity} />
        <div className={`demo ${density === 'compact' ? 'awsui-compact-mode' : ''}`}>
          <Container header={<Header variant="h3">pedidos</Header>}>
            <KeyValuePairs columns={2} items={[{ label: 'Tipo', value: 'Padrão' }, { label: 'Retenção', value: '4 dias' }]} />
          </Container>
          <Table
            variant="embedded"
            contentDensity={density}
            columnDefinitions={[
              { id: 'name', header: 'Nome', cell: (i) => i.name },
              { id: 'type', header: 'Tipo', cell: (i) => i.type },
            ]}
            items={instances.slice(0, 3)}
          />
        </div>
      </Section>

      <Section title="Como ligar">
        <Snippet code={code} />
      </Section>

      <Section title="Princípios">
        <Cards
          items={[
            { title: 'Consistência', text: 'A redução vale para todos os componentes e telas.' },
            { title: 'Escolha', text: 'A pessoa decide o nível que prefere.' },
            { title: 'Leitura', text: 'Ajuda, primeiros passos e erros não são apertados por inteiro.' },
            { title: 'Interação', text: 'Alvos pequenos não encolhem a ponto de atrapalhar.' },
          ]}
        />
        <Points items={['Deixe a confortável como padrão.', 'Guarde a preferência.']} />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://cloudscape.design/foundation/visual-foundation/content-density/' }

export default page
