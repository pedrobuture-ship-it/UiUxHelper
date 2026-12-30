import { Field, Input, tokens, typographyStyles, webLightTheme, type Theme } from '@fluentui/react-components'
import { useState } from 'react'
import { Copy, Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Compare } from '../../usage'

const ramp = ['caption2', 'caption2Strong', 'caption1', 'caption1Strong', 'caption1Stronger', 'body1', 'body1Strong', 'body1Stronger', 'body2', 'subtitle2', 'subtitle2Stronger', 'subtitle1', 'title3', 'title2', 'title1', 'largeTitle', 'display'] as const

// "var(--fontSizeBase300)" -> "14px"
const value = (css: unknown) => String(webLightTheme[String(css).slice(6, -1) as keyof Theme])

type Row = [string, string, string]

const platforms: Record<string, { font: string; unit: string; rows: Row[] }> = {
  Windows: {
    font: 'Segoe UI Variable',
    unit: 'px',
    rows: [
      ['Caption', 'Regular', '12/16'], ['Body', 'Regular', '14/20'], ['Body Strong', 'Semibold', '14/20'], ['Body large', 'Regular', '18/24'],
      ['Subtitle', 'Semibold', '20/28'], ['Title', 'Semibold', '28/36'], ['Large Title', 'Semibold', '40/52'], ['Display', 'Semibold', '68/92'],
    ],
  },
  macOS: {
    font: 'San Francisco Pro',
    unit: 'pt',
    rows: [
      ['Caption 1', 'Regular', '10/13'], ['Caption 1 Strong', 'Semibold', '10/13'], ['Body 1', 'Regular', '13/16'], ['Body 1 Strong', 'Semibold', '13/16'],
      ['Subtitle 2', 'Regular', '11/14'], ['Subtitle 1', 'Bold', '13/16'], ['Title 3', 'Regular', '15/20'], ['Title 3 Strong', 'Semibold', '15/20'],
      ['Title 2', 'Regular', '17/22'], ['Title 2 Strong', 'Bold', '17/22'], ['Title 1', 'Regular', '22/26'], ['Title 1 Strong', 'Bold', '22/26'],
      ['Large Title', 'Regular', '26/32'], ['Display', 'Bold', '30/40'],
    ],
  },
  iOS: {
    font: 'San Francisco Pro',
    unit: 'pt',
    rows: [
      ['Caption 2', 'Regular', '12/16'], ['Caption 1', 'Regular', '13/18'], ['Caption 1 Strong', 'Semibold', '13/18'], ['Body 2', 'Regular', '15/20'],
      ['Body 2 Strong', 'Semibold', '15/20'], ['Body 1', 'Regular', '17/22'], ['Body 1 Strong', 'Semibold', '17/22'], ['Title 3', 'Semibold', '20/25'],
      ['Title 2', 'Semibold', '22/28'], ['Title 1', 'Bold', '28/34'], ['Large Title', 'Bold', '34/41'], ['Display', 'Bold', '60/70'],
    ],
  },
  Android: {
    font: 'Roboto',
    unit: 'sp',
    rows: [
      ['Caption 2', 'Regular', '12/16'], ['Caption 1', 'Regular', '13/18'], ['Caption 1 Strong', 'Medium', '13/18'], ['Body 2', 'Regular', '14/20'],
      ['Body 2 Strong', 'Medium', '14/20'], ['Body 1', 'Regular', '16/24'], ['Body 1 Strong', 'Semibold', '16/24'], ['Title 3', 'Medium', '18/24'],
      ['Title 2', 'Medium', '20/24'], ['Title 1', 'Bold', '24/32'], ['Large Title', 'Regular', '34/44'], ['Display', 'Regular', '60/72'],
    ],
  },
}

function Page() {
  const [text, setText] = useState('Ordem de serviço pronta')
  const [platform, setPlatform] = useState('Windows')
  const chosen = platforms[platform]

  return (
    <>
      <p>
        A fonte principal do Fluent é a <b>Segoe UI</b>, mas cada plataforma usa a sua fonte nativa, que é familiar e
        acessível.
      </p>

      <Section title="Escala para a web">
        <Field label="Escreva algo para testar">
          <Input value={text} onChange={(_, d) => setText(d.value)} />
        </Field>
        <p>Clique num estilo para copiá-lo.</p>
        <div className="ramp">
          {ramp.map((name) => {
            const style = typographyStyles[name]
            return (
              <Copy key={name} text={`typographyStyles.${name}`} className="type">
                <code>
                  {name}
                  <br />
                  {value(style.fontSize).replace('px', '')}/{value(style.lineHeight).replace('px', '')} · {value(style.fontWeight)}
                </code>
                <span style={{ fontFamily: tokens.fontFamilyBase, fontSize: style.fontSize, lineHeight: style.lineHeight, fontWeight: style.fontWeight }}>{text || 'Aa'}</span>
              </Copy>
            )
          })}
        </div>
      </Section>

      <Section title="Outras plataformas">
        <Segmented label="Plataforma" value={platform} options={Object.keys(platforms)} onChange={setPlatform} />
        <p>
          Fonte: <b>{chosen.font}</b>
        </p>
        <Table head={['Estilo', 'Peso', `Tamanho/linha (${chosen.unit})`]} rows={chosen.rows} />
      </Section>

      <Section title="Como escrever o texto">
        <Compare
          good={{ caption: 'Só a primeira letra maiúscula.', node: <span>Seu pedido foi enviado</span> }}
          bad={{ caption: 'Tudo em maiúsculas cansa a leitura.', node: <span style={{ textTransform: 'uppercase' }}>Seu pedido foi enviado</span> }}
        />
        <Compare
          good={{ caption: 'Alinhado à esquerda, em idiomas como o português.', node: <span>O equipamento chegou sem o carregador. Avisamos o cliente por mensagem.</span> }}
          bad={{ caption: 'Bloco longo à direita: o olho se perde a cada linha.', node: <span style={{ textAlign: 'right' }}>O equipamento chegou sem o carregador. Avisamos o cliente por mensagem.</span> }}
        />
        <Points
          items={[
            'À direita só em idiomas como árabe e hebraico, ou numa nota lateral curta.',
            'Centralizado só em trechos pequenos.',
            'Cor principal dá destaque; um neutro mais claro rebaixa o texto na hierarquia.',
            'Contraste mínimo de 4,5:1 no texto comum e 3:1 no texto grande (o site considera grande acima de 18,5px em negrito ou 24px normal).',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://fluent2.microsoft.design/typography' }
export default page
