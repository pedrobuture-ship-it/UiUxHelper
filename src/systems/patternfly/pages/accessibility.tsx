import { Cards, Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  return (
    <>
      <p>
        A meta do PatternFly é o <b>nível AA das WCAG 2.2</b>. Os componentes passam por testes automáticos com o axe,
        testes manuais de teclado e leitores de tela. Isso não garante que o seu produto seja acessível: o conteúdo e a
        montagem são seus.
      </p>

      <Section title="Paridade de experiência">
        <Points
          items={[
            'Mouse, toque e teclado chegam ao mesmo conteúdo.',
            'O que aparece ao passar o mouse aparece também ao focar pelo teclado.',
            'O leitor de tela ouve o mesmo que se vê.',
            'Nada importante fica escondido atrás de um gesto.',
          ]}
        />
      </Section>

      <Section title="Para quem pensar">
        <Cards
          items={[
            { title: 'Motricidade', text: 'Foco bem visível no teclado e alvos grandes para mouse e toque.' },
            { title: 'Sem visão', text: 'Elementos semânticos e rótulos que fazem sentido fora do contexto.' },
            { title: 'Baixa visão', text: 'Contraste, informação que não depende só de cor e leiaute que aguenta texto ampliado.' },
            { title: 'Cognição', text: 'Texto claro, curto, em blocos, com hierarquia.' },
          ]}
        />
      </Section>

      <Section title="O que fica com você">
        <Table
          head={['Ponto', 'Como fazer']}
          rows={[
            ['Nomes', <>Todo controle tem rótulo; sem texto visível, use <code>aria-label</code>.</>],
            ['Campos', <>Associe o <code>label</code> ao campo.</>],
            ['Ícones', <>Decorativo: <code>aria-hidden</code>. Com significado: dê o mesmo recado em texto.</>],
            ['Imagens', <>Texto alternativo com o mesmo sentido; vazio se for só enfeite.</>],
            ['Diálogos', 'Prender o foco enquanto abertos.'],
            ['Áreas com rolagem', 'Alcançáveis pelo teclado e com nome.'],
            ['Regiões', 'Duas navegações na página pedem nomes diferentes.'],
            ['Conteúdo que muda', 'Avisar também quem não vê a mudança.'],
          ]}
        />
      </Section>

      <Section title="Testar">
        <Points
          items={[
            'Valide o HTML.',
            'Rode o axe (extensão do navegador ou nos testes automatizados).',
            'Percorra a tela só com o teclado.',
            'Use um leitor de tela: VoiceOver com Safari, NVDA com Firefox, JAWS com Chrome.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.patternfly.org/accessibility/overview' }

export default page
