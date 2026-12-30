import { useState } from 'react'
import { Breadcrumb, Steps, Tabs } from 'tdesign-react'
import { Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'
import { NoNavigation } from '../demo'

function Page() {
  const [tab, setTab] = useState<string | number>('data')
  const [step, setStep] = useState<string | number>(1)

  return (
    <>
      <p>
        O menu é a navegação principal; os outros componentes mostram <b>onde a pessoa está</b> e encurtam o caminho dentro
        de uma área.
      </p>

      <Section title="Juntos numa tela">
        <div className="td-wide stack" style={{ gap: 16 }}>
          <NoNavigation>
            <Breadcrumb
              options={[{ content: 'Projetos', href: '#' }, { content: 'Loja virtual', href: '#' }, { content: 'Configurações' }]}
            />
          </NoNavigation>
          <Tabs
            value={tab}
            onChange={setTab}
            list={[
              { value: 'data', label: 'Dados', panel: <p>Nome, endereço e idioma.</p> },
              { value: 'team', label: 'Equipe', panel: <p>Quem tem acesso.</p> },
              { value: 'bills', label: 'Cobrança', panel: <p>Plano e faturas.</p> },
            ]}
          />
          <Steps
            current={step}
            onChange={(next) => setStep(next)}
            options={[
              { title: 'Carrinho', value: 0 },
              { title: 'Entrega', value: 1 },
              { title: 'Pagamento', value: 2 },
            ]}
          />
        </div>
      </Section>

      <Section title="Qual usar">
        <Table
          head={['Componente', 'Quando']}
          rows={[
            ['Menu', 'Navegação do produto; agrupe em níveis quando não couber numa tela.'],
            ['Breadcrumb', 'Mais de dois níveis. É auxiliar: não deve chamar mais atenção que o título.'],
            ['Tabs', 'Separar tipos de conteúdo sem trocar de página. Sem quebra de linha: deslize.'],
            ['Steps', 'Tarefa em etapas. Sem rolagem lateral: reduza os passos ou use na vertical.'],
            ['Anchor', 'Página longa, para pular a uma seção.'],
            ['Pagination', 'Muitos itens, divididos em páginas, abaixo da lista.'],
            ['BackTop', 'Um só por página, depois de rolar, sem cobrir nada importante.'],
          ]}
        />
      </Section>

      <Section title="Na prática">
        <Points
          items={[
            'Texto longo na trilha pode ser cortado, com o nome inteiro ao passar o ponteiro.',
            'Ícone numa aba vem acompanhado de texto.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://tdesign.tencent.com/react/components/menu' }

export default page
