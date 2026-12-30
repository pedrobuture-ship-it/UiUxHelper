import { Cards, Points, Section } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  return (
    <>
      <p>
        Spectrum é o design system da Adobe. A versão 2, a que esta pasta mostra pela biblioteca <b>React Spectrum</b>, revisou cor, tipografia, leiaute, ícones,
        estados e componentes para deixar os produtos mais acolhedores e adaptáveis.
      </p>

      <Section title="Os quatro princípios">
        <Cards
          items={[
            { title: 'Racional', text: 'Cada componente e padrão parte de situações reais de uso. É um conjunto de recursos adaptáveis, não um manual rígido.' },
            { title: 'Humano', text: 'As necessidades das pessoas vêm primeiro, com compromisso com inclusão, acessibilidade, honestidade e respeito. Utilidade e prazer contam.' },
            { title: 'Focado', text: 'Entrega o que é preciso, na hora em que é preciso. Cada enfeite tem motivo e cada aviso tem relevância.' },
            { title: 'Colaborativo', text: 'É de todos: cresce com quem o usa, olhando as questões por vários lados, ajustando e repetindo.' },
          ]}
        />
      </Section>

      <Section title="Para que servem">
        <Points
          items={[
            'São a base sobre a qual o sistema foi construído.',
            'Orientam as escolhas na hora de montar um produto.',
            'Servem de critério para avaliar uma decisão já tomada.',
            'Valem para desenho, código, texto e estratégia, não só para o visual.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://spectrum.adobe.com/getting-started/principles' }

export default page
