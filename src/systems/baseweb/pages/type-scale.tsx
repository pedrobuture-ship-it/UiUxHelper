import { useStyletron } from 'baseui'
import { useState, type CSSProperties } from 'react'
import { Copy, Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'

const families = {
  Display: ['XSmall', 'Small', 'Medium', 'Large'],
  Heading: ['XSmall', 'Small', 'Medium', 'Large', 'XLarge', 'XXLarge'],
  Label: ['XSmall', 'Small', 'Medium', 'Large'],
  Paragraph: ['XSmall', 'Small', 'Medium', 'Large'],
}
type Family = keyof typeof families
const names: [Family, string][] = [['Display', 'Display'], ['Heading', 'Título'], ['Label', 'Rótulo'], ['Paragraph', 'Parágrafo']]
const samples: Record<Family, string> = { Display: 'Chegou', Heading: 'Para onde vamos?', Label: 'Confirmar embarque', Paragraph: 'Seu motorista chega em quatro minutos.' }

function Page() {
  const [, theme] = useStyletron()
  const [family, setFamily] = useState<Family>('Heading')
  const [mono, setMono] = useState<'não' | 'sim'>('não')
  const styles = theme.typography as unknown as Record<string, CSSProperties>

  return (
    <>
      <p>
        O texto tem quatro famílias de estilo, cada uma com uma função. Escolha primeiro a <b>função</b> e depois o
        tamanho.
      </p>

      <Section title="Escala">
        <Segmented label="Família" value={family} options={names} onChange={setFamily} />
        <Segmented label="Largura fixa" value={mono} options={[['não', 'Normal'], ['sim', 'Mono']]} onChange={setMono} />
        <div className="stack">
        {families[family].map((size) => {
          const name = `${mono === 'sim' ? 'Mono' : ''}${family}${size}`
          const style = styles[name]
          return (
            <Copy key={name} text={`theme.typography.${name}`} className="type">
              <code>
                {name}
                <br />
                {String(style.fontSize)}/{String(style.lineHeight)} · {style.fontWeight === 'normal' ? 400 : style.fontWeight}
              </code>
              <span style={style}>{samples[family]}</span>
            </Copy>
          )
        })}
        </div>
      </Section>

      <Section title="Para que serve cada uma">
        <Table
          head={['Família', 'Use em']}
          rows={[
            ['Display', 'Poucas palavras em grande destaque: um número, uma capa'],
            ['Heading', 'Títulos de página e de seção'],
            ['Label', 'Botões, campos, abas: textos de uma linha'],
            ['Paragraph', 'Leitura'],
            ['Mono', 'Códigos e números que precisam alinhar'],
          ]}
        />
      </Section>

      <Section title="No código">
        <Points
          items={[
            <>Pronto: <code>{'<HeadingLarge>'}</code> ou <code>{'<ParagraphSmall>'}</code>, de <code>baseui/typography</code>.</>,
            <>No seu CSS: espalhe <code>theme.typography.LabelMedium</code>, que traz fonte, peso, tamanho e linha.</>,
            <>O tamanho visual não define o nível do título. Use a prop <code>as</code> ou o componente Heading.</>,
          ]}
        />
      </Section>

      <Section title="A fonte">
        <p>
          O tema pede a Uber Move, que é da empresa e não vem no pacote. Aqui, e no seu projeto, aparece a fonte do sistema.
          Para usar outra, troque <code>fontFamily</code> em <code>createTheme</code>.
        </p>
      </Section>
    </>
  )
}

const doc: PageDoc = { Page, source: 'https://baseweb.design/components/typography/' }
export default doc
