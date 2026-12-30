import { Switch } from '@patternfly/react-core'
import { useState } from 'react'
import { Points, Section, Snippet, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Tokens } from '../tokens'

const text = 'Cluster 01 em operação'

function Page({ dark }: { dark: boolean }) {
  const [tabular, setTabular] = useState(false)
  const size = (css: string, family: 'heading' | 'body') => (
    <span style={{ fontSize: css, fontFamily: `var(--pf-t--global--font--family--${family})`, fontWeight: family === 'heading' ? 'var(--pf-t--global--font--weight--heading--default)' : undefined, whiteSpace: 'nowrap' }}>{text}</span>
  )

  return (
    <>
      <p>
        Três famílias abertas da Red Hat: <b>Red Hat Display</b> nos títulos, <b>Red Hat Text</b> no corpo e{' '}
        <b>Red Hat Mono</b> no código. Os tamanhos são em <code>rem</code>, sobre uma raiz de 16px.
      </p>

      <Section title="Títulos">
        <Tokens
          dark={dark}
          sample={(css) => size(css, 'heading')}
          rows={[
            ['global--font--size--heading--h1', 'H1: título da página.'],
            ['global--font--size--heading--h2', 'H2.'],
            ['global--font--size--heading--h3', 'H3.'],
            ['global--font--size--heading--h4', 'H4 a H6.'],
          ]}
        />
      </Section>

      <Section title="Corpo">
        <Tokens
          dark={dark}
          sample={(css) => size(css, 'body')}
          rows={[
            ['global--font--size--body--lg', 'Texto maior, como em estados vazios grandes.'],
            ['global--font--size--body--default', 'Texto comum.'],
            ['global--font--size--body--sm', 'Texto de apoio.'],
          ]}
        />
      </Section>

      <Section title="Peso e altura de linha">
        <Tokens
          dark={dark}
          rows={[
            ['global--font--weight--body--default', 'Corpo.'],
            ['global--font--weight--body--bold', 'Destaque no corpo.'],
            ['global--font--weight--heading--default', 'Títulos.'],
            ['global--font--weight--heading--bold', 'Título com mais peso.'],
            ['global--font--line-height--heading', 'Títulos.'],
            ['global--font--line-height--body', 'Corpo.'],
          ]}
        />
      </Section>

      <Section title="Nível e tamanho são coisas diferentes">
        <p>
          Se um H2 parecer grande demais, mantenha o H2 e mude só o tamanho com o componente <code>Title</code>.
        </p>
        <Snippet code={`<Title headingLevel="h2" size="lg">\n  Recursos do projeto\n</Title>`} />
      </Section>

      <Section title="Números alinhados">
        <Switch id="pf-tabular" label="Algarismos de largura igual (pf-v6-m-tabular-nums)" isChecked={tabular} onChange={(_, v) => setTabular(v)} />
        <div className={tabular ? 'pf-v6-m-tabular-nums' : undefined} style={{ display: 'table', textAlign: 'right' }}>
          {['1.111,11', '8.888,88', '4.070,19'].map((n) => (
            <div key={n}>{n}</div>
          ))}
        </div>
        <p>Use quando os números mudam na tela ou precisam ficar em coluna; no texto corrido, o proporcional lê melhor.</p>
      </Section>

      <Section title="Legibilidade">
        <Table
          head={['Ponto', 'Recomendação']}
          rows={[
            ['Comprimento da linha', 'Entre 20 e 100 caracteres.'],
            ['Hierarquia', 'O H1 é o maior; cada nível abaixo diminui.'],
            ['Espaçamento', 'Considere a altura da linha ao escolher o espaçador.'],
          ]}
        />
        <Points items={['Marque títulos com os níveis de verdade: leitores de tela navegam por eles.']} />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.patternfly.org/foundations-and-styles/typography' }

export default page
