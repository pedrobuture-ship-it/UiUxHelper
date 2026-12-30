import { breakpoints } from '@carbon/layout'
import { useState } from 'react'
import { Cards, Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'

const rem = (v: string) => `${parseFloat(v) * 16}px`

function Page() {
  const [columns, setColumns] = useState('4')
  const [mode, setMode] = useState<'32' | '1' | '0'>('32')

  return (
    <>
      <p>
        A <b>2x Grid</b> é a base geométrica do design da IBM. A ideia é dividir ou multiplicar por dois, sobre uma{' '}
        <b>mini unidade</b> quadrada de 8px.
      </p>

      <Section title="Dividir por dois">
        <Segmented label="Colunas" value={columns} options={['1', '2', '4', '8', '16']} onChange={setColumns} />
        <Segmented label="Calha" value={mode} options={[['32', 'Larga (32px)'], ['1', 'Condensada (1px)'], ['0', 'Sem']]} onChange={setMode} />
        <div className="demo" style={{ display: 'grid', gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, gap: Number(mode) }}>
          {Array.from({ length: Number(columns) }, (_, i) => (
            <div key={i} style={{ height: 64, display: 'grid', placeItems: 'center', background: 'var(--cds-layer-accent-01)', fontSize: 11 }}>
              {i + 1}
            </div>
          ))}
        </div>
        <p>Calha junta aproxima conteúdo relacionado; calha larga separa.</p>
      </Section>

      <Section title="Pontos de quebra">
        <Table
          head={['Nome', 'A partir de', 'Colunas', 'Margem']}
          rows={Object.entries(breakpoints).map(([name, b]) => [<code>{name}</code>, rem(b.width), b.columns, rem(b.margin)])}
        />
      </Section>

      <Section title="Três jeitos de crescer">
        <Cards
          items={[
            { title: 'Fluida', text: 'O número de colunas é fixo e a largura acompanha a tela. Boa para editorial e painéis.' },
            { title: 'Fixa', text: 'Caixas de tamanho fixo que se repetem e quebram linha. Boa quando se quer ver mais itens.' },
            { title: 'Híbrida', text: 'Uma dimensão fixa e a outra fluida, como um cabeçalho ou painel lateral.' },
          ]}
        />
      </Section>

      <Section title="Alinhamento">
        <Points
          items={[
            'Alinhe o texto à borda do preenchimento da caixa (16px).',
            'Mantenha linhas-guia visíveis, na horizontal e na vertical.',
            'Cabeçalho e navegação lateral mudam o espaço do conteúdo; painéis flutuantes não.',
            'Ao dimensionar caixas, prefira proporções padrão, como 1:1, 2:1, 4:3 ou 16:9.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.carbondesignsystem.com/building-blocks/foundations/2x-grid' }
export default page
