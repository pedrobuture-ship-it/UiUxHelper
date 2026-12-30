import { useState, type CSSProperties } from 'react'
import { Cards, Points, Range, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'
import { resolve, themes } from '../tokens'

type Nav = 'Lateral' | 'Topo' | 'Mista'

const box: CSSProperties = {
  display: 'grid',
  placeItems: 'center',
  padding: 6,
  background: 'var(--td-bg-color-component)',
  borderRadius: 'var(--td-radius-default)',
  font: 'var(--td-font-body-small)',
}

const block: CSSProperties = { ...box, background: 'var(--td-brand-color-light)' }

function Page({ dark }: { dark: boolean }) {
  const [nav, setNav] = useState<Nav>('Lateral')
  const [gutter, setGutter] = useState(16)
  const [span, setSpan] = useState(4)
  const tokens = themes(dark)
  const areas = {
    Lateral: '"side header" "side content" "side footer"',
    Topo: '"header header" "content content" "footer footer"',
    Mista: '"header header" "side content" "side footer"',
  }[nav]

  return (
    <>
      <p>
        O guia parte de telas de computador com até quatro áreas (cabeçalho, conteúdo, lateral e rodapé) e desenha em quadros
        de <b>1440</b> ou <b>1920px</b>.
      </p>

      <Section title="Três tipos de navegação">
        <Segmented label="Navegação" value={nav} options={['Lateral', 'Topo', 'Mista']} onChange={setNav} />
        <div style={{ display: 'grid', gap: 4, gridTemplateColumns: nav === 'Topo' ? '1fr 1fr' : '90px 1fr', gridTemplateRows: '32px 100px 28px', gridTemplateAreas: areas, maxWidth: 440 }}>
          <div style={{ ...box, gridArea: 'header' }}>Cabeçalho</div>
          {nav !== 'Topo' && <div style={{ ...block, gridArea: 'side' }}>Lateral</div>}
          <div style={{ ...box, gridArea: 'content' }}>Conteúdo</div>
          <div style={{ ...box, gridArea: 'footer' }}>Rodapé</div>
        </div>
        <Cards
          items={[
            { title: 'Lateral', text: 'Troca de página rápida e boa para hierarquias fundas; o conteúdo fica mais estreito.' },
            { title: 'Topo', text: 'Aproveita a largura, mas cabe menos navegação. O conteúdo costuma ter largura fixa.' },
            { title: 'Mista', text: 'Combina as duas, para produtos com muitas áreas.' },
          ]}
        />
      </Section>

      <Section title="Doze colunas">
        <Range label="Calha (gutter)" value={gutter} min={8} max={32} step={8} unit="px" onChange={setGutter} />
        <Range label="Colunas por bloco" value={span} min={2} max={6} onChange={setSpan} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: gutter }}>
          {Array.from({ length: Math.floor(12 / span) }, (_, i) => (
            <div key={i} style={{ ...block, gridColumn: `span ${span}`, height: 40 }}>
              {span}/12
            </div>
          ))}
        </div>
        <p>
          No código, é o <code>Row</code> com <code>Col span</code> (a grade do componente tem 12 colunas). A calha sugerida
          é de 16px e a margem de segurança, de 24px.
        </p>
      </Section>

      <Section title="Larguras de tela">
        <Table
          head={['Token', 'A partir de']}
          rows={['xs', 'sm', 'md', 'lg', 'xl', 'xxl'].map((s) => [<code>--td-screen-{s}</code>, resolve(tokens, `--td-screen-${s}`)])}
        />
      </Section>

      <Section title="Regras do guia">
        <Points
          items={[
            'Barra lateral de 232px aberta e 64px recolhida; recolhe sozinha abaixo de 992px.',
            'Grade fixa com largura mínima de 768px; acima disso, fluida.',
            'Em telas muito largas, limite o conteúdo (a sugestão é 1688px) e alinhe à esquerda.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://tdesign.tencent.com/design/layout' }

export default page
