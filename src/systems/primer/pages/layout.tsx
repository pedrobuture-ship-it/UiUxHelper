import { useState } from 'react'
import { Cards, Points, Range, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

function Block({ label, flex, height = 56 }: { label: string; flex?: string; height?: number }) {
  return (
    <div style={{ flex, minHeight: height, display: 'grid', placeItems: 'center', borderRadius: 6, border: '1px dashed var(--borderColor-accent-emphasis)', background: 'var(--bgColor-accent-muted)', fontSize: 12 }}>
      {label}
    </div>
  )
}

function Page() {
  const [width, setWidth] = useState(1024)
  const range = width < 768 ? 'narrow' : width < 1400 ? 'regular' : 'wide'
  const columns = { narrow: 1, regular: 2, wide: 3 }[range]

  return (
    <>
      <p>
        Uma página é lida aos poucos, de cima para baixo e do começo para o fim da linha. O layout serve para tirar
        atrito desse caminho: <b>limpo, calmo e sem perder função</b> em telas pequenas.
      </p>

      <Section title="Faixas de tela">
        <Range label="Largura da tela" value={width} min={320} max={1600} step={8} unit="px" onChange={setWidth} />
        <p>
          Faixa <b>{range}</b>: até {columns} {columns === 1 ? 'coluna' : 'colunas'}.
        </p>
        <div style={{ display: 'flex', flexDirection: columns === 1 ? 'column' : 'row', gap: 8 }}>
          <Block label="Conteúdo" flex="2" height={90} />
          {columns > 1 && <Block label="Painel" flex="1" height={90} />}
          {columns === 1 && <Block label="Painel (desce ou vira outra tela)" />}
          {columns > 2 && <Block label="Terceira coluna" flex="1" height={90} />}
        </div>
        <Table head={['Faixa', 'Largura', 'Colunas']} rows={[['narrow', 'menor que 768px', '1'], ['regular', 'a partir de 768px', 'até 2'], ['wide', 'a partir de 1400px', 'até 3']]} />
      </Section>

      <Section title="Pontos de quebra">
        <p>São marcas numa régua, para ajuste fino. Quem decide o desenho da página são as faixas.</p>
        <Table
          head={['Nome', 'Largura', 'Margem do conteúdo', 'Margem do painel']}
          rows={[
            ['xsmall', '320px', '16px', '16px'],
            ['small', '544px', '16px', '16px'],
            ['medium', '768px', '16px', '16px'],
            ['large', '1012px', '16px', '16px'],
            ['xlarge', '1280px', '24px', '16px'],
            ['xxlarge', '1400px', '24px', '16px'],
          ]}
        />
      </Section>

      <Section title="Tipos de página">
        <Cards
          items={[
            { title: 'Página inteira', text: 'Conteúdo e painel centralizados, em geral até 1280px.' },
            { title: 'Dividida', text: 'Painel colado à esquerda com rolagem própria, para lista e detalhe.' },
            { title: 'Intermediária', text: 'Login, confirmação de senha, espera longa. Até 320px.' },
          ]}
        />
      </Section>

      <Section title="Anatomia">
        <div className="stack">
          <Block label="Cabeçalho do app (rola junto, não fica fixo)" height={36} />
          <Block label="Contexto: dono / repositório" height={32} />
          <Block label="Regiões da página" height={90} />
          <Block label="Rodapé (abaixo da dobra)" height={32} />
        </div>
        <Points items={['A região de contexto diz onde a pessoa está; não é uma trilha com o caminho inteiro.', 'Telas de manipular muitos dados podem dispensar o rodapé.']} />
      </Section>
    </>
  )
}

export default { Page, source: 'https://primer.style/product/getting-started/foundations/layout/' } satisfies PageDoc
