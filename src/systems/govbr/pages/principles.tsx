import { Cards, Points, Section } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  return (
    <>
      <p>
        O Padrão Digital de Governo parte de uma imagem: os serviços públicos digitais como um <b>balcão único de
        atendimento</b>. Quem usa um deve se sentir em casa nos outros.
      </p>

      <Section title="Os cinco princípios">
        <Cards
          items={[
            { title: 'Experiência única', text: 'Os serviços compartilham estrutura e visual, o que dá confiança e reduz o que se precisa aprender. Consistente, mas adaptável ao contexto.' },
            { title: 'Eficiência e clareza', text: 'Processos simples e informação organizada, com o essencial primeiro. Mais etapas valem a pena se ficar mais claro.' },
            { title: 'Acessibilidade', text: 'Atender a diferentes necessidades e formas de acesso, seguindo o e-MAG, o modelo de acessibilidade em governo eletrônico.' },
            { title: 'Reutilização', text: 'Usar os componentes que já existem. Se for preciso criar outro, respeitar o padrão visual e de funcionamento.' },
            { title: 'Colaboração', text: 'O padrão melhora aos poucos e em conjunto, a partir do que os cidadãos precisam e do que já se aprendeu.' },
          ]}
        />
      </Section>

      <Section title="Na prática">
        <Points
          items={[
            'Entenda primeiro a necessidade da pessoa; só depois escolha a tecnologia.',
            'Antes de desenhar algo novo, procure o componente na pasta ao lado.',
            'Não sacrifique a compreensão para ganhar um clique.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.gov.br/ds/introducao/principios' }

export default page
