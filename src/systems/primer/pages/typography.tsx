import { Heading, Text } from '@primer/react'
import { useState } from 'react'
import { Copy, Points, Range, Section, Table } from '../../page'
import type { PageDoc } from '../../types'
import { useComputed } from '../tokens'

const styles = [
  ['display', 'Números em destaque'],
  ['title-large', 'Título da página'],
  ['title-medium', 'Título de seção'],
  ['title-small', 'Título de bloco'],
  ['subtitle', 'Subtítulo'],
  ['body-large', 'Texto de leitura longa'],
  ['body-medium', 'O corpo padrão da interface'],
  ['body-small', 'Texto de apoio'],
  ['caption', 'Legendas'],
  ['codeBlock', 'Blocos de código'],
]

/** title-large vira --text-title-shorthand-large. */
const token = (style: string) => {
  const [family, size] = style.split('-')
  return `--text-${family}-shorthand${size ? `-${size}` : ''}`
}

function Style({ name, use, sample }: { name: string; use: string; sample: string }) {
  const [ref, size] = useComputed<HTMLSpanElement>('font-size', [name])
  return (
    <Copy text={`font: var(${token(name)});`} className="type">
      <code>
        {name} · {size}
      </code>
      <span ref={ref} style={{ font: `var(${token(name)})` }}>
        {sample || use}
      </span>
    </Copy>
  )
}

function Page() {
  const [measure, setMeasure] = useState(80)

  return (
    <>
      <p>
        Cada estilo é um token que define de uma vez <b>peso, tamanho, altura de linha e família</b>. Os tamanhos usam
        rem, então respeitam a fonte que a pessoa escolheu no navegador. A família é a Mona Sans quando instalada, com
        as fontes do sistema em seguida.
      </p>

      <Section title="Estilos">
        <p>Clique para copiar o CSS.</p>
        <div className="stack">
          {styles.map(([name, use]) => (
            <Style key={name} name={name} use={use} sample="" />
          ))}
        </div>
      </Section>

      <Section title="Pesos">
        <Table
          head={['Token', 'Exemplo']}
          rows={(['light', 'normal', 'medium', 'semibold'] as const).map((w) => [<code>--base-text-weight-{w}</code>, <Text weight={w}>Revisão aprovada</Text>])}
        />
      </Section>

      <Section title="Comprimento da linha">
        <p>Até uns 80 caracteres a leitura flui; bem mais que isso, o olho se perde na volta.</p>
        <Range label="Caracteres por linha" value={measure} min={30} max={140} step={5} onChange={setMeasure} />
        <p style={{ maxWidth: `${measure}ch` }}>
          Uma boa descrição de pull request conta o que mudou, por que mudou e como testar. Quem revisa não precisa
          adivinhar a intenção, e quem chega depois entende a decisão sem abrir cada commit.
        </p>
      </Section>

      <Section title="Hierarquia">
        <Heading as="h4" variant="small">O nível é semântica, o tamanho é visual</Heading>
        <Points
          items={[
            'Não troque o nível do título só para mudar o tamanho.',
            'Ênfase por peso e tamanho antes de cor.',
            'Texto alinhado à esquerda; centralizar e justificar é exceção.',
            'Use os tokens de peso, não números soltos.',
          ]}
        />
      </Section>
    </>
  )
}

export default { Page, source: 'https://primer.style/product/getting-started/foundations/typography/' } satisfies PageDoc
