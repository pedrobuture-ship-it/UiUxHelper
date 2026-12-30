import { Cards, Points, Section } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  return (
    <>
      <p>
        O desenho é feito no <b>Figma</b>, com o kit do PatternFly 6. O produto também precisa estar no PatternFly 6: o
        kit e os tokens não servem para versões anteriores.
      </p>

      <Section title="O que vem no kit">
        <Cards
          items={[
            { title: 'Componentes', text: 'A biblioteca completa.' },
            { title: 'Tokens', text: 'Variáveis e estilos do Figma, com os mesmos nomes do código, usando / no lugar de --.' },
            { title: 'Telas', text: 'Demonstrações de páginas inteiras.' },
          ]}
        />
      </Section>

      <Section title="Primeiros passos">
        <Points
          items={[
            'Instale o kit pela página oficial (quem não é da Red Hat faz uma cópia do arquivo).',
            'Instale as fontes Red Hat.',
            'Leia a página de boas-vindas do arquivo.',
            'Quem usa uma cópia precisa buscar as atualizações por conta própria.',
          ]}
        />
      </Section>

      <Section title="Ao desenhar">
        <Points
          items={[
            'Ajuste o componente pelas propriedades antes de desmontá-lo.',
            'Em peças próprias, escolha o token semântico mais próximo da função.',
            'O Sketch não é mais mantido para o PatternFly 6.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.patternfly.org/get-started/design' }

export default page
