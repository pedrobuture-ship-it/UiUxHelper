import { style } from '@react-spectrum/s2/style' with { type: 'macro' }
import { useState } from 'react'
import { Cards, Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Live } from '../demo'
import { px, token, type Scale } from '../tokens'

// Cada chamada da macro precisa do valor escrito: ela roda na compilação.
const specimens = [
  ["heading-2xl", style({ font: 'heading-2xl', margin: 0 })],
  ["heading", style({ font: 'heading', margin: 0 })],
  ["title-lg", style({ font: 'title-lg', margin: 0 })],
  ["title-sm", style({ font: 'title-sm', margin: 0 })],
  ["body", style({ font: 'body', margin: 0 })],
  ["body-sm", style({ font: 'body-sm', margin: 0 })],
  ["detail", style({ font: 'detail', margin: 0 })],
  ["ui", style({ font: 'ui', margin: 0 })],
  ["code-sm", style({ font: 'code-sm', margin: 0 })],
] as const

const families = [
  ['heading', 'Heading', ['xxxxl', 'xxxl', 'xxl', 'xl', 'l', 'm', 's', 'xs', 'xxs']],
  ['title', 'Title', ['xxxl', 'xxl', 'xl', 'l', 'm', 's', 'xs']],
  ['body', 'Body', ['xxxl', 'xxl', 'xl', 'l', 'm', 's', 'xs', 'xxs']],
  ['detail', 'Detail', ['xl', 'l', 'm', 's', 'xs']],
  ['code', 'Code', ['xl', 'l', 'm', 's', 'xs']],
] as const

const scaleSteps = ['25', '50', '75', '100', '200', '300', '400', '500', '600', '700', '800', '900', '1000', '1100', '1200', '1300', '1400', '1500']

function Page() {
  const [text, setText] = useState('Catálogo de outono: 24 peças')
  const [scale, setScale] = useState<Scale>('desktop')

  return (
    <>
      <p>
        A fonte do Spectrum é a <b>Adobe Clean Spectrum</b>, variável, baseada na fonte corporativa da Adobe. Ela <b>não é livre</b>: nesta pasta entra a{' '}
        <b>Source Sans 3</b>, também da Adobe e sob licença OFL. As medidas abaixo são as do sistema.
      </p>

      <Section title="Experimente">
        <label className="control">
          <span>Texto de amostra</span>
          <input type="text" value={text} onChange={(e) => setText(e.target.value)} />
        </label>
        <Live className="sp-type">
          {specimens.map(([name, className]) => (
            <div key={name}>
              <code>{name}</code>
              <p className={className}>{text}</p>
            </div>
          ))}
        </Live>
      </Section>

      <Section title="Cinco famílias de estilo">
        <Segmented label="Escala" value={scale} options={[['desktop', 'Computador'], ['mobile', 'Celular']]} onChange={setScale} />
        <Table
          head={['Família', 'Tamanhos (token: valor)']}
          rows={families.map(([prefix, title, sizes]) => [title, <code>{sizes.filter((s) => token(`${prefix}-size-${s}`) !== '—').map((s) => `${s}: ${token(`${prefix}-size-${s}`, 'light', scale)}`).join(' · ')}</code>])}
        />
      </Section>

      <Section title="Escala de tamanhos">
        <p>
          Os tamanhos crescem na razão 1,125 (segunda maior) a partir do <code>font-size-100</code>, arredondados. Não invente tamanhos no meio.
        </p>
        <Table head={['Token', 'Computador', 'Celular']} rows={scaleSteps.map((s) => [<code>font-size-{s}</code>, `${px(`font-size-${s}`)} px`, `${px(`font-size-${s}`, 'mobile')} px`])} />
      </Section>

      <Section title="Pesos">
        <Cards
          items={[
            { title: 'ExtraBold', text: 'O mais pesado recomendado, para os títulos de página (Heading).' },
            { title: 'Bold', text: 'O foco principal de um bloco: títulos (Title), nomes e rótulos de botão.' },
            { title: 'Medium', text: 'Rótulos que acompanham ícones, como botões de ação, selos e etiquetas.' },
            { title: 'Regular', text: 'O padrão: texto corrido, campos e tudo que a pessoa digita.' },
          ]}
        />
      </Section>

      <Section title="Uso">
        <Points
          items={[
            'Sublinhado é só para links; para dar ênfase, use negrito ou itálico.',
            'Maiúsculas só na primeira letra da frase; evite tudo em caixa alta nos componentes.',
            'Números em tabelas: algarismos de largura fixa, alinhados à direita.',
            'Parágrafos com cerca de 70 caracteres de largura, sem ficar abaixo de 50 nem passar de 120.',
            'Não justifique o texto.',
            `Entrelinha: ${token('body-line-height')} no texto corrido e ${token('heading-line-height')} nos títulos.`,
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://spectrum.adobe.com/foundations/typography/typography-system' }

export default page
