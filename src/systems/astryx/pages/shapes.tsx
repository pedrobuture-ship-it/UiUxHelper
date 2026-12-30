import { useState } from 'react'
import { Points, Range, Section, Table } from '../../page'
import type { PageDoc } from '../../types'
import { names, tokens } from '../tokens'

const uses: Record<string, string> = {
  '--radius-none': 'Cantos retos',
  '--radius-inner': 'Elementos dentro de outros',
  '--radius-element': 'Controles: botões, campos, seletores',
  '--radius-container': 'Contêineres: cartões, painéis, diálogos',
  '--radius-page': 'Contêineres do tamanho da página',
  '--radius-chat': 'Balões e caixa de conversa',
  '--radius-full': 'Pílulas: selos, avatares',
  '--radius-data-key': 'Marcas de legenda em gráficos',
}

function Page() {
  const [padding, setPadding] = useState(8)

  return (
    <>
      <p>
        Os raios têm nomes de função, do menor ao maior: inner, element, container e page. O tema pode multiplicar a escala
        inteira; none, full e data-key ficam fixos.
      </p>

      <Section title="Escala do tema Neutral">
        <Table
          head={['Token', 'Vale', 'Uso', 'Amostra']}
          rows={names('--radius-').map((n) => [<code>{n}</code>, tokens[n], uses[n] ?? '', <span style={{ display: 'block', width: 56, height: 36, background: 'var(--color-background-blue)', borderRadius: `var(${n})` }} />])}
        />
      </Section>

      <Section title="Cantos concêntricos">
        <p>Dentro de um contêiner com preenchimento, o raio de dentro é o de fora menos o preenchimento, para as curvas ficarem paralelas.</p>
        <Range label="Preenchimento" value={padding} min={0} max={16} unit="px" onChange={setPadding} />
        <div style={{ padding, borderRadius: 'var(--radius-container)', border: '1px solid var(--color-border-emphasized)', maxWidth: 280 }}>
          <div className="ax-demo" style={{ borderRadius: `max(0px, calc(var(--radius-container) - ${padding}px))` }}>
            conteúdo
          </div>
        </div>
      </Section>

      <Section title="Regras">
        <Points items={['Controles com --radius-element, contêineres com --radius-container.', '--radius-page só em peças do tamanho da página, nunca em elementos pequenos.', 'Não escreva o raio em pixels: ele não acompanharia o tema.']} />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://astryx.atmeta.com/docs/shape' }

export default page
