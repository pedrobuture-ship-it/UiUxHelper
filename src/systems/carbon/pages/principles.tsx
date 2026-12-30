import { Cards, Points, Section } from '../../page'
import type { PageDoc } from '../../types'

const principles = [
  { title: 'Aberto', text: 'É construído por muita gente, no modelo de código aberto. Quem usa também pode contribuir.' },
  { title: 'Inclusivo', text: 'Pensado e testado para funcionar para todas as pessoas, seja qual for a capacidade ou a situação.' },
  { title: 'Modular e flexível', text: 'As peças foram feitas para se combinar em qualquer arranjo que a tarefa pedir.' },
  { title: 'A pessoa primeiro', text: 'As decisões partem de pesquisa sobre o que as pessoas precisam fazer.' },
  { title: 'Consistente', text: 'Tudo nasce da mesma linguagem visual, a IBM Design Language, e por isso trabalha junto.' },
]

function Page() {
  return (
    <>
      <p>
        Carbon é o design system aberto da IBM: código, kits de design e orientação. O nome vem do elemento químico,
        que forma estruturas complexas a partir de partes simples.
      </p>
      <Section title="Princípios">
        <Cards items={principles} />
      </Section>
      <Section title="O que vem na caixa">
        <Points
          items={[
            <><b>Fundamentos</b>: cor, tipografia, grade, espaçamento, ícones e movimento.</>,
            <><b>Componentes</b>: React e Web Components mantidos pelo time; Angular, Vue e Svelte pela comunidade.</>,
            <><b>Padrões</b>: soluções para tarefas inteiras, como formulários, avisos e estados vazios.</>,
            <><b>Kits do Figma</b> com os mesmos nomes usados no código.</>,
          ]}
        />
      </Section>
      <Section title="Para revisar uma tela">
        <Points
          items={[
            'Dá para usar só com o teclado?',
            'Cada peça veio do sistema, ou há algo refeito à mão sem motivo?',
            'As cores e os tamanhos são tokens?',
            'A tela ajuda a pessoa a concluir a tarefa, sem distrair?',
          ]}
        />
        <p>
          <small>Estas quatro perguntas são uma sugestão minha; não estão na página oficial.</small>
        </p>
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.carbondesignsystem.com/getting-started/about-carbon' }
export default page
