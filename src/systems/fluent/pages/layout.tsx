import { tokens, webLightTheme, type Theme } from '@fluentui/react-components'
import { useState } from 'react'
import { Cards, Copy, Points, Range, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

const spacing = ['XXS', 'XS', 'SNudge', 'S', 'MNudge', 'M', 'L', 'XL', 'XXL', 'XXXL'].map((s) => `spacingHorizontal${s}` as keyof Theme)

function Page() {
  const [inside, setInside] = useState(4)
  const [between, setBetween] = useState(24)
  const [columns, setColumns] = useState(12)
  const [gutter, setGutter] = useState(12)
  const [margin, setMargin] = useState(16)

  return (
    <>
      <p>
        Espaço é o que agrupa. Coisas próximas parecem relacionadas, e quanto mais ar em volta, mais atenção o elemento
        recebe. A base é uma unidade de <b>4px</b>.
      </p>

      <Section title="Proximidade">
        <p>Aumente o espaço dentro dos grupos até ele igualar o espaço entre eles, e veja a relação sumir.</p>
        <div className="options">
          <Range label="Dentro do grupo" value={inside} min={0} max={40} step={4} unit="px" onChange={setInside} />
          <Range label="Entre grupos" value={between} min={4} max={48} step={4} unit="px" onChange={setBetween} />
        </div>
        <div className="demo stack" style={{ gap: between }}>
          {[['Cliente', 'Marina Souza'], ['Equipamento', 'Notebook'], ['Prazo', 'Sexta-feira']].map(([title, text]) => (
            <div key={title} className="stack" style={{ gap: inside }}>
              <small style={{ color: tokens.colorNeutralForeground3 }}>{title}</small>
              <span>{text}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Escala de espaçamento">
        <p>Clique para copiar o token.</p>
        <div className="stack" style={{ gap: 2 }}>
          {spacing.map((name) => (
            <Copy key={name} text={`tokens.${name}`} className="bar">
              <code>{name}</code>
              <code>{String(webLightTheme[name])}</code>
              <span style={{ width: tokens[name] as string }} />
            </Copy>
          ))}
        </div>
        <p>A escala do site vai além, com 28, 36, 40, 48, 52 e 56px, que não são tokens deste tema.</p>
      </Section>

      <Section title="Grade">
        <div className="options">
          <Range label="Colunas" value={columns} min={1} max={12} onChange={setColumns} />
          <Range label="Calha" value={gutter} min={0} max={32} step={4} unit="px" onChange={setGutter} />
          <Range label="Margem" value={margin} min={0} max={48} step={8} unit="px" onChange={setMargin} />
        </div>
        <div className="demo" style={{ padding: `12px ${margin}px`, display: 'grid', gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, gap: gutter }}>
          {Array.from({ length: columns }, (_, i) => (
            <div key={i} style={{ height: 70, display: 'grid', placeItems: 'center', background: tokens.colorBrandBackground2, borderRadius: 3, fontSize: 11 }}>
              {i + 1}
            </div>
          ))}
        </div>
        <Points
          items={[
            'Doze colunas é o mais comum: divide em metades, terços, quartos e sextos.',
            'A calha é múltiplo de 4px e pode mudar a cada ponto de quebra, assim como a margem.',
            'Outros tipos: linha de base (ritmo do texto), manuscrito (uma coluna de leitura) e modular (colunas e linhas).',
          ]}
        />
      </Section>

      <Section title="Pontos de quebra">
        <Table
          head={['Classe', 'Largura (px)']}
          rows={[['small', '320 a 479'], ['medium', '480 a 639'], ['large', '640 a 1023'], ['x-large', '1024 a 1365'], ['xx-large', '1366 a 1919'], ['xxx-large', '1920 ou mais']]}
        />
      </Section>

      <Section title="Técnicas responsivas">
        <Cards
          items={[
            { title: 'Reposicionar', text: 'Mudar de lugar, como passar de empilhado para lado a lado.' },
            { title: 'Redimensionar', text: 'Crescer elementos e margens, como uma imagem de topo.' },
            { title: 'Refluir', text: 'De uma coluna para duas quando há espaço.' },
            { title: 'Mostrar ou esconder', text: 'Menos detalhes em telas pequenas.' },
            { title: 'Reorganizar', text: 'Lista e detalhe lado a lado na tela grande, em etapas na pequena.' },
          ]}
        />
      </Section>

      <Section title="Alvo de toque">
        <div className="row" style={{ alignItems: 'flex-end', gap: 24 }}>
          {([[44, 'iOS e Web'], [48, 'Android']] as const).map(([size, where]) => (
            <figure key={where} style={{ margin: 0, textAlign: 'center' }}>
              <div style={{ width: size, height: size, margin: '0 auto', border: `2px dashed ${tokens.colorBrandStroke1}`, borderRadius: 6 }} />
              <figcaption>
                {size} × {size}
                <br />
                {where}
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://fluent2.microsoft.design/layout' }
export default page
