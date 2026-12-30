import { useState } from 'react'
import { Copy, Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'
import '@primer/primitives/dist/css/functional/themes/dark-dimmed.css'
import '@primer/primitives/dist/css/functional/themes/dark-high-contrast.css'
import '@primer/primitives/dist/css/functional/themes/light-high-contrast.css'
import { themeAttributes, themes, useComputed, type ThemeName } from '../tokens'

const samples = ['bgColor-default', 'fgColor-default', 'borderColor-default', 'bgColor-accent-emphasis', 'button-primary-bgColor-rest']

function Row({ token, theme }: { token: string; theme: ThemeName }) {
  const [ref, value] = useComputed<HTMLSpanElement>('background-color', [theme])
  return (
    <Copy text={`var(--${token})`} className="color">
      <span ref={ref} style={{ background: `var(--${token})` }} />
      <b>{token}</b>
      <code>{value}</code>
    </Copy>
  )
}

function Page({ dark }: { dark: boolean }) {
  const [theme, setTheme] = useState<ThemeName>(dark ? 'dark' : 'light')

  return (
    <>
      <p>
        Um <b>token</b> é um nome para uma decisão de design. O código usa o nome; o tema decide o valor. No Primer os
        tokens são variáveis CSS, vindas do pacote <code>@primer/primitives</code>.
      </p>

      <Section title="Três camadas">
        <Table
          head={['Camada', 'Exemplo', 'Quando usar']}
          rows={[
            ['Base', <code>base-color-green-5</code>, 'Nunca direto: só alimenta as outras.'],
            ['Funcional', <code>fgColor-muted</code>, 'No dia a dia. Muda com o tema.'],
            ['Componente ou padrão', <code>button-primary-bgColor-hover</code>, 'Só no CSS daquele componente.'],
          ]}
        />
      </Section>

      <Section title="Anatomia do nome">
        <p>
          <code>prefixo-namespace-padrão-variante-propriedade-escala</code>. Só a propriedade é obrigatória.
        </p>
        <Table
          head={['Parte', 'Para quê', 'Exemplo']}
          rows={[
            ['prefixo', 'Separa um sabor do Primer', 'brand'],
            ['namespace', 'Diz o nível', 'base'],
            ['padrão', 'Grupo ou componente, em camelCase', 'control, button'],
            ['variante', 'Estilo, uma só', 'danger, small'],
            ['propriedade', 'Em geral uma propriedade CSS', 'bgColor, borderWidth'],
            ['escala', 'Estado, densidade, espessura', 'hover, condensed, thick'],
          ]}
        />
        <Points items={['Cores: default, muted (secundária) e emphasis (forte).', 'Tamanhos: xsmall a xxlarge.', 'Densidade: condensed, normal, spacious.', 'Telas: narrow, regular, wide.']} />
      </Section>

      <Section title="O mesmo nome em cada tema">
        <Segmented label="Tema" value={theme} options={Object.entries(themes) as [ThemeName, string][]} onChange={setTheme} />
        <div className="colors" {...themeAttributes(theme)}>
          {samples.map((token) => (
            <Row key={token} token={token} theme={theme} />
          ))}
        </div>
      </Section>
    </>
  )
}

export default { Page, source: 'https://primer.style/product/primitives/token-names/' } satisfies PageDoc
