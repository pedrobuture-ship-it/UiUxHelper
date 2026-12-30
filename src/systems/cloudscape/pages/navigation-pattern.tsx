import { useState } from 'react'
import { Cards, Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Wireframe } from '../shell'

const layouts = [
  ['both', 'Superior e lateral'],
  ['side', 'Só lateral'],
  ['top', 'Só superior'],
] as ['both' | 'side' | 'top', string][]

function Page() {
  const [kind, setKind] = useState<'both' | 'side' | 'top'>('both')

  return (
    <>
      <p>
        A navegação lateral mostra a <b>estrutura do serviço</b>; a barra superior reúne o que é <b>global</b> e
        independe dela, como busca, avisos e conta. Dá para usar uma, outra ou as duas.
      </p>

      <Section title="Combinações">
        <Segmented label="Navegação" value={kind} options={layouts} onChange={setKind} />
        <div className="demo">
          <Wireframe
            bar={kind === 'side' ? undefined : ['Nome do serviço', 'Busca', 'Avisos · Ajustes · Conta']}
            side={kind === 'top' ? undefined : 'Visão geral · Filas · Registros'}
            main="Conteúdo da página"
          />
        </div>
        <Table
          head={['O que oferece', 'Superior e lateral', 'Só lateral', 'Só superior']}
          rows={[
            ['Navegação pela estrutura', 'Sim', 'Sim', 'Não'],
            ['Navegação utilitária', 'Sim', 'Não', 'Sim'],
            ['Busca global', 'Sim', 'Não', 'Sim'],
          ]}
        />
      </Section>

      <Section title="Barra superior">
        <Points
          items={[
            'A identidade do serviço vem primeiro.',
            'Busca global no meio, se houver; use sugestões quando der para levar direto ao resultado.',
            'Avisos, ajustes e conta à direita, sempre visíveis.',
          ]}
        />
      </Section>

      <Section title="Navegação lateral">
        <Cards
          items={[
            { title: 'Aberta', text: 'Mostra todos os textos e rótulos de seção.' },
            { title: 'Recolhida', text: 'Vira um trilho estreito de ícones, com o nome na dica.' },
            { title: 'Fechada', text: 'Some por completo e devolve o espaço ao conteúdo.' },
          ]}
        />
        <p>Organize pelos usos principais e pelo modo como as pessoas pensam os recursos.</p>
        <Points items={['Em páginas de detalhes, comece aberta.', 'Em formulários de criação, comece fechada.']} />
      </Section>

      <Section title="Trilha e painéis">
        <Points
          items={[
            'A trilha de um detalhe segue serviço, tipo de recurso e nome do recurso.',
            'O painel de ajuda é o primeiro na ordem dos painéis da direita.',
            'Painéis divididos e gavetas guardam tarefas de apoio e aceitam campos e botões.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://cloudscape.design/patterns/general/service-navigation/' }

export default page
