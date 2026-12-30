import { List, ListItem } from '@astryxdesign/core/List'
import { useState } from 'react'
import { Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'

type Density = 'compact' | 'balanced' | 'spacious'

function Page() {
  const [density, setDensity] = useState<Density>('balanced')

  return (
    <>
      <p>A densidade acompanha a frequência de uso: quem varre muitos dados precisa de linhas justas; decisões raras ou delicadas pedem respiro.</p>

      <Section title="Experimente">
        <Segmented label="density" value={density} options={['compact', 'balanced', 'spacious']} onChange={setDensity} />
        <div style={{ maxWidth: 420 }}>
          <List density={density} hasDividers>
            <ListItem label="Pedido 1041" description="Ana Prado" />
            <ListItem label="Pedido 1042" description="Bruno Lima" />
            <ListItem label="Pedido 1043" description="Carla Souza" />
          </List>
        </div>
      </Section>

      <Section title="Qual usar">
        <Table
          head={['Densidade', 'Onde', 'Tamanho de controle']}
          rows={[
            ['compact', 'Registros, monitores, muitos dados', 'sm (28px)'],
            ['balanced', 'A maioria das tabelas e listas', 'sm ou md (32px)'],
            ['spacious', 'Ajustes e listas curtas de escolha', 'md ou lg (36px)'],
          ]}
        />
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'Um só tamanho de controle por linha, para alinharem.',
            'Para o produto inteiro mais denso ou mais folgado, mude os tokens no tema, não tela por tela.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://astryx.atmeta.com/docs/layout' }

export default page
