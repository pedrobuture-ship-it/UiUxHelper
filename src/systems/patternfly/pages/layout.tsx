import { Grid, GridItem } from '@patternfly/react-core'
import { useState } from 'react'
import { Points, Range, Section, Snippet, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Tokens } from '../tokens'

function Page({ dark }: { dark: boolean }) {
  const [span, setSpan] = useState(8)

  return (
    <>
      <p>
        <b>Leiautes</b> são a estrutura onde os componentes ficam. Cuidam do alinhamento e da resposta à largura da tela e
        podem ser combinados na mesma página.
      </p>

      <Section title="Os leiautes">
        <Table
          head={['Leiaute', 'Serve para']}
          rows={[
            ['Grid', 'Grade fixa de 12 colunas.'],
            ['Flex', 'Caixa flexível controlada por propriedades.'],
            ['Gallery', 'Itens de mesma largura que quebram linha.'],
            ['Stack', 'Coluna em que um item pode ocupar o resto.'],
            ['Split', 'Linha em que um item pode ocupar o resto.'],
            ['Level', 'Itens distribuídos numa linha.'],
            ['Bullseye', 'Centralizar um elemento.'],
          ]}
        />
      </Section>

      <Section title="Doze colunas">
        <Range label="Colunas do conteúdo" value={span} min={3} max={9} onChange={setSpan} />
        <Grid hasGutter>
          <GridItem span={span as 8}>
            <div className="ptf-block">{span}</div>
          </GridItem>
          <GridItem span={(12 - span) as 4}>
            <div className="ptf-block">{12 - span}</div>
          </GridItem>
        </Grid>
        <p>Em cada linha, a soma dos itens fecha 12. Há variações por largura, como neste trecho:</p>
        <Snippet code={`<Grid hasGutter>\n  <GridItem span={12} md={8}>Conteúdo</GridItem>\n  <GridItem span={12} md={4}>Lateral</GridItem>\n</Grid>`} />
      </Section>

      <Section title="Pontos de corte">
        <Tokens
          dark={dark}
          rows={[
            ['global--breakpoint--xs', 'A partir daqui: telas pequenas.'],
            ['global--breakpoint--sm', 'sm'],
            ['global--breakpoint--md', 'md'],
            ['global--breakpoint--lg', 'lg'],
            ['global--breakpoint--xl', 'xl'],
            ['global--breakpoint--2xl', '2xl'],
          ]}
        />
      </Section>

      <Section title="Na prática">
        <Points
          items={[
            'A moldura do aplicativo é o componente Page: cabeçalho, menu lateral e seções.',
            'Prefira os leiautes prontos a CSS próprio para posicionar componentes.',
            'Teste em tela estreita e com o texto ampliado.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.patternfly.org/foundations-and-styles/layouts/overview' }

export default page
