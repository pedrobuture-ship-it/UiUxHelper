import { Cards, Points, Section } from '../../page'
import type { PageDoc } from '../../types'

const principles = [
  {
    title: 'Natural em cada plataforma',
    want: 'Quero saber o que fazer.',
    works: 'O layout se adapta à tela e à plataforma. Reaproveitar componentes nativos em cerca de 80% do tempo libera esforço para o que é próprio do produto.',
    feels: 'O que é intuitivo e esperado gera confiança.',
  },
  {
    title: 'Feito para o foco',
    want: 'Quero continuar no meu ritmo.',
    works: 'A tecnologia se comunica e responde bem, sem entrar no caminho.',
    feels: 'Menos ruído deixa a pessoa calma, concentrada e segura.',
  },
  {
    title: 'Um por todos, todos por um',
    want: 'Quero ser incluído.',
    works: 'Envolver cedo pessoas com capacidades e perspectivas diferentes leva a soluções melhores.',
    feels: 'Ser considerado faz a pessoa sentir que pertence.',
  },
  {
    title: 'Inconfundivelmente Microsoft',
    want: 'Quero reconhecer o que procuro.',
    works: 'Cor, som, ilustração e ícones ligam os produtos e criam familiaridade.',
    feels: 'Um pouco de personalidade faz diferença.',
  },
]

function Page() {
  return (
    <>
      <p>São os valores compartilhados que orientam as decisões de design. Cada um tem um lado funcional e um emocional.</p>
      {principles.map((p, i) => (
        <Section key={p.title} title={`${i + 1}. ${p.title}`}>
          <p>
            <i>“{p.want}”</i>
          </p>
          <Cards
            items={[
              { title: 'O que o faz funcionar', text: p.works },
              { title: 'O que o faz ser sentido', text: p.feels },
            ]}
          />
        </Section>
      ))}
      <Section title="Para revisar uma tela">
        <Points
          items={[
            'Alguém que nunca viu entende o que fazer?',
            'Há algo disputando atenção sem precisar?',
            'Funciona só com teclado, com zoom e com leitor de tela?',
            'Parece parte do mesmo produto que as outras telas?',
          ]}
        />
        <p>
          <small>Estas quatro perguntas são uma sugestão minha; não estão na página oficial.</small>
        </p>
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://fluent2.microsoft.design/design-principles' }
export default page
