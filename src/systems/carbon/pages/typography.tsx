import * as type from '@carbon/type'
import { useState, type CSSProperties } from 'react'
import { Cards, Copy, Points, Section, Segmented, Snippet } from '../../page'
import type { PageDoc } from '../../types'
import { kebab } from '../tokens'

const sets: Record<string, string[]> = {
  Utilitários: ['label01', 'helperText01', 'legal01', 'code01', 'code02'],
  Corpo: ['bodyCompact01', 'bodyCompact02', 'body01', 'body02'],
  Títulos: ['headingCompact01', 'heading01', 'heading02', 'heading03', 'heading04', 'heading05', 'heading06', 'heading07'],
}

/** A escala da IBM: cada passo soma 2px, e o salto cresce de quatro em quatro. */
const scale = Array.from({ length: 14 }, (_, i) => i + 1).reduce<number[]>((all, n) => (n === 1 ? [12] : [...all, all[n - 2] + (Math.floor((n - 2) / 4) + 1) * 2]), [])

function Page() {
  const [set, setSet] = useState('Corpo')
  const [text, setText] = useState('Design é como funciona')

  return (
    <>
      <p>
        A família é a <b>IBM Plex</b>, aberta, em Sans, Serif e Mono. Os estilos prontos se chamam <b>tokens de tipo</b>{' '}
        e juntam tamanho, peso, altura de linha e espaçamento.
      </p>

      <Section title="Produtivo e expressivo">
        <Cards
          items={[
            { title: 'Produtivo (-01)', text: 'Mais compacto, para telas de trabalho. Títulos de tamanho fixo.' },
            { title: 'Expressivo (-02)', text: 'Maior, para páginas editoriais e de divulgação. Títulos que crescem com a tela.' },
          ]}
        />
      </Section>

      <Section title="Os estilos">
        <Segmented label="Grupo" value={set} options={Object.keys(sets)} onChange={setSet} />
        <label className="control">
          Texto de teste
          <input value={text} onChange={(e) => setText(e.target.value)} />
        </label>
        <div className="stack" style={{ gap: 0 }}>
          {sets[set].map((name) => {
            const style = (type as unknown as Record<string, CSSProperties>)[name]
            return (
              <Copy key={name} text={`$${kebab(name)}`} className="type">
                <code>
                  {kebab(name)}
                  <br />
                  {style.fontSize} · {style.fontWeight}
                </code>
                <span style={{ ...style, fontFamily: name.startsWith('code') ? "'IBM Plex Mono', monospace" : undefined }}>{text}</span>
              </Copy>
            )
          })}
        </div>
        <Snippet code={"@use '@carbon/react/scss/type';\n\nh2 {\n  @include type.type-style('heading-04');\n}"} />
      </Section>

      <Section title="A escala">
        <p>Começa em 12px. A cada passo soma-se um incremento que cresce 2px de quatro em quatro:</p>
        <p>
          <code>{scale.join(' · ')}</code>
        </p>
      </Section>

      <Section title="Pesos e uso">
        <Points
          items={[
            'Light (300), Regular (400) e SemiBold (600) bastam.',
            'SemiBold serve a títulos curtos, não a parágrafos.',
            'Um texto Light bem maior pode pesar mais na hierarquia que um negrito pequeno.',
            'Itálico só para destaque pontual, como nomes de obras e termos técnicos.',
            'Texto corrido em cor neutra; o azul fica para o que age.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.carbondesignsystem.com/building-blocks/foundations/typography' }
export default page
