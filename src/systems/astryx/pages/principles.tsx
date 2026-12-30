import { Cards, Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  return (
    <>
      <p>
        O Astryx é o design system aberto da Meta para aplicações em React. A documentação resume a filosofia em poucas
        ideias: usar os componentes antes do HTML cru, dar nomes às decisões visuais e deixar as peças abertas para quem
        precisa ir além.
      </p>

      <Section title="Quatro ideias">
        <Cards
          items={[
            { title: 'Componentes primeiro', text: 'O que um componente já cobre não se refaz com elementos soltos.' },
            { title: 'Tokens com nome de função', text: 'Cor, espaço e raio são nomeados pelo papel, não pela aparência.' },
            { title: 'Código sem tema', text: 'A aplicação não cita cores nem medidas: tema e modo escuro funcionam sozinhos.' },
            { title: 'Interior aberto', text: 'As peças internas são exportadas e podem ser compostas, sem brigar com a biblioteca.' },
          ]}
        />
      </Section>

      <Section title="Regras de quem constrói">
        <Points
          items={[
            'Decidir a moldura da tela e o espaço de cada região antes de escrever o conteúdo.',
            'Dados densos em linhas (Table, List), com divisórias; Card só para itens independentes.',
            'Estilo próprio com StyleX ou Tailwind, sempre apontando para os tokens.',
            'Campos de formulário controlados (valor + mudança).',
            'Navegação pelo useLinkComponent, para o roteador da aplicação poder entrar.',
          ]}
        />
      </Section>

      <Section title="Evite">
        <Table
          head={['Em vez de', 'Use']}
          rows={[
            ['Estilo inline em elementos crus', 'xstyle nos componentes'],
            ['Cor fixa (#fff)', 'var(--color-*)'],
            ['Espaço fixo (16px)', 'Tokens de espaçamento'],
            ['<a> escrito à mão', 'useLinkComponent e LinkProvider'],
            ['Card em volta de tudo', 'Seções e linhas'],
            ['Badge como enfeite', 'Badge só para estado ou categoria; StatusDot ou Token no resto'],
            ['Inventar props', 'Ler a documentação do componente'],
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://astryx.atmeta.com/docs/principles' }

export default page
