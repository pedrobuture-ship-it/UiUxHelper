import { theme, Typography } from 'antd'
import { useState } from 'react'
import { Points, Section, Segmented, Snippet, Table } from '../../page'
import type { PageDoc } from '../../types'

const sizes = [
  ['fontSizeHeading1', 'lineHeightHeading1', 'Título 1'],
  ['fontSizeHeading2', 'lineHeightHeading2', 'Título 2'],
  ['fontSizeHeading3', 'lineHeightHeading3', 'Título 3'],
  ['fontSizeHeading4', 'lineHeightHeading4', 'Título 4'],
  ['fontSizeHeading5', 'lineHeightHeading5', 'Título 5'],
  ['fontSizeLG', 'lineHeightLG', 'Corpo grande'],
  ['fontSize', 'lineHeight', 'Corpo'],
  ['fontSizeSM', 'lineHeightSM', 'Corpo pequeno'],
] as const

function Page() {
  const { token } = theme.useToken()
  const [tabular, setTabular] = useState<'normal' | 'tabular-nums'>('normal')

  return (
    <>
      <p>
        A preferência é a <b>fonte do sistema</b> de cada aparelho, com alternativas para as várias plataformas. O corpo tem
        14px com linha de 22px.
      </p>

      <Section title="Pilha de fontes">
        <Snippet code={token.fontFamily.replace(/\n/g, ' ')} />
      </Section>

      <Section title="Escala">
        <Table
          head={['Amostra', 'Tamanho', 'Linha']}
          rows={sizes.map(([size, line, label]) => [
            <span style={{ fontSize: token[size], lineHeight: token[line], fontWeight: size.includes('Heading') ? token.fontWeightStrong : 400 }}>{label}</span>,
            `${token[size]}px`,
            `${Math.round(Number(token[size]) * Number(token[line]))}px`,
          ])}
        />
        <Points items={['Fora de páginas de destaque, use de três a cinco tamanhos.', 'Na maioria dos casos bastam os pesos 400 e 500; o 600 fica para destaques.']} />
      </Section>

      <Section title="Números em coluna">
        <Segmented label="font-variant-numeric" value={tabular} options={['normal', 'tabular-nums']} onChange={setTabular} />
        <div style={{ fontVariantNumeric: tabular, textAlign: 'right', width: 130, fontSize: 20 }}>
          <div>1.111.111</div>
          <div>8.888.888</div>
        </div>
        <p>Com algarismos tabulares, as casas ficam alinhadas e a comparação é imediata.</p>
      </Section>

      <Section title="Componente">
        <Typography.Title level={4}>Typography.Title</Typography.Title>
        <Typography.Paragraph>
          Use <Typography.Text strong>Typography</Typography.Text> para herdar a escala, as cores e ações como{' '}
          <Typography.Text copyable>copiar</Typography.Text>.
        </Typography.Paragraph>
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://ant.design/docs/spec/font' }

export default page
