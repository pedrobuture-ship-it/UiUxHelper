import { Copy, Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

const shadows = [['sm', 1], ['md', 3], ['lg', 6], ['xl', 9]] as const

function Page() {
  return (
    <>
      <p>
        Elevação é a distância imaginária acima do fundo. Ela diz o que está <b>por cima de quê</b> e é mostrada por sombra.
      </p>

      <Section title="Sombras prontas">
        <p>Clique para copiar.</p>
        <div className="colors">
          {shadows.map(([name, offset]) => (
            <Copy key={name} text={`var(--surface-shadow-${name})`} className="shadow" style={{ boxShadow: `0 ${offset}px 6px rgba(0, 0, 0, 0.16)`, background: '#fff', color: '#333' }}>
              <b>{name}</b>
              <code>deslocamento {offset}px</code>
            </Copy>
          ))}
        </div>
      </Section>

      <Section title="Camadas">
        <Table
          head={['Camada', 'z-index', 'O que costuma estar ali']}
          rows={[
            [<code>--z-index-layer-0</code>, '0', 'O fundo e a maior parte do conteúdo.'],
            [<code>--z-index-layer-1</code>, '1000', 'Cabeçalho, menu fixo, cartão, Magic Button.'],
            [<code>--z-index-layer-2</code>, '2000', 'Acima da camada 1.'],
            [<code>--z-index-layer-3</code>, '3000', 'Acima da camada 2.'],
            [<code>--z-index-layer-4</code>, '4000', 'O topo de tudo.'],
          ]}
        />
      </Section>

      <Section title="Boas práticas">
        <Points
          items={[
            'Quanto mais alto, mais relevante naquele momento.',
            'A sombra precisa ser perceptível, sem virar enfeite.',
            'Para leitor de tela a elevação é implícita: garanta que o que está por cima seja lido primeiro.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.gov.br/ds/fundamentos-visuais/elevacao' }

export default page
