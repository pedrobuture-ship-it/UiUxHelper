import { Breadcrumb, Steps } from 'antd'
import { useState } from 'react'
import { Points, Range, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

const trail = ['Início', 'Clientes', 'Aurora', 'Pedidos', '2026-014', 'Itens', 'Detalhe']

function Page() {
  const [depth, setDepth] = useState(3)

  return (
    <>
      <p>
        Navegação é tudo o que diz <b>onde estou, para onde posso ir e como chego</b>. Dê pistas, mantenha o comportamento
        coerente e reduza as trocas de página.
      </p>

      <Section title="Profundidade da trilha">
        <Range label="Níveis" value={depth} min={2} max={7} onChange={setDepth} />
        <Breadcrumb items={trail.slice(0, depth).map((title) => ({ title }))} />
        <p>
          {depth < 3 ? 'Curta: é o ideal.' : depth <= 5 ? 'Aceitável; com muitos níveis, esconda alguns.' : 'Passou de cinco: reveja a estrutura.'}
        </p>
      </Section>

      <Section title="Cada peça no seu lugar">
        <Table
          head={['Componente', 'Papel']}
          rows={[
            ['Menu', 'Seções do produto, no topo ou na lateral.'],
            ['Breadcrumb', 'Posição na hierarquia. Dispensável se outra navegação já diz isso.'],
            ['Tabs', 'Partes do mesmo assunto, sem sair da página.'],
            ['Steps', 'Tarefa com etapas em ordem definida.'],
            ['Pagination', 'Fatias de uma lista longa.'],
          ]}
        />
      </Section>

      <Section title="Etapas">
        <Steps size="small" current={1} items={[{ title: 'Dados' }, { title: 'Pagamento' }, { title: 'Revisão' }]} />
        <Points items={['Na horizontal: de 3 a 4 passos, com títulos curtos.', 'Na vertical: muitos passos ou número variável, com descrição.']} />
      </Section>

      <Section title="Teste">
        <Points
          items={[
            'Abra uma página qualquer sem passar pelo início.',
            'Dá para saber onde se está e o que há acima?',
            'O texto de cada link diz aonde ele leva?',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://ant.design/docs/spec/navigation' }

export default page
