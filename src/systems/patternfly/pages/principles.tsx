import { Cards, Points, Section } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  return (
    <>
      <p>
        O PatternFly é um design system de código aberto para <b>software corporativo</b>, mantido pela Red Hat com a
        comunidade. A documentação não traz uma página única de princípios: aqui estão reunidos os compromissos que ela
        declara.
      </p>

      <Section title="O que ele persegue">
        <Cards
          items={[
            { title: 'Consistência', text: 'Um vocabulário comum entre design e código, para produtos parecidos se comportarem igual.' },
            { title: 'Uso de verdade', text: 'Telas de trabalho, com muitos dados e tarefas longas: clareza vale mais que enfeite.' },
            { title: 'Acessibilidade', text: 'Componentes testados, com meta no nível AA das WCAG 2.2.' },
            { title: 'Código aberto', text: 'Licença MIT, transparência e contribuição da comunidade.' },
          ]}
        />
      </Section>

      <Section title="Princípios de movimento">
        <Cards
          items={[
            { title: 'Intencional', text: 'Guia sem distrair e ajuda a concluir a tarefa.' },
            { title: 'Consistente', text: 'Previsível, igual de um produto a outro.' },
            { title: 'Envolvente', text: 'Dá caráter e celebra o que a pessoa conseguiu.' },
            { title: 'Inclusivo', text: 'É sempre opcional e respeita a preferência de quem usa.' },
          ]}
        />
      </Section>

      <Section title="Para recursos com IA">
        <Cards
          items={[
            { title: 'Responsável', text: 'Há papéis definidos para responder pelo impacto.' },
            { title: 'Explicável', text: 'A pessoa consegue entender como a decisão saiu.' },
            { title: 'Transparente', text: 'Nada escondido sobre quem decide e como.' },
            { title: 'Justo', text: 'Inclui, é acessível e não amplia vieses.' },
            { title: 'Centrado em pessoas', text: 'Resolve uma necessidade real e respeita autonomia e privacidade.' },
          ]}
        />
        <Points items={['Quem usa precisa saber quando está falando com uma IA.', 'Se o modelo tem pouca confiança no resultado, a tela mostra isso.']} />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.patternfly.org/about-us' }

export default page
