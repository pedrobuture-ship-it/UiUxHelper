import { Cards, Points, Section } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  return (
    <>
      <p>
        O padrão serve a serviços das três esferas: federal, estadual e municipal. Para quem desenha, o caminho começa pela
        base e só depois vai aos componentes.
      </p>

      <Section title="Ordem sugerida">
        <Cards
          items={[
            { title: '1. Princípios', text: 'São a régua para qualquer decisão.' },
            { title: '2. Fundamentos visuais', text: 'Cor, tipografia, espaço, ícones: a linguagem comum.' },
            { title: '3. Comunidade', text: 'Há um espaço no Discord para dúvidas e sugestões.' },
            { title: '4. Arquivos', text: 'Baixe os materiais na área de downloads do site oficial.' },
          ]}
        />
      </Section>

      <Section title="Cuidado com a marca">
        <Points
          items={[
            'O padrão visual é aberto, mas brasão, marca gov.br e o botão oficial de login identificam o governo: não os use em projeto que não seja oficial.',
          ]}
        />
      </Section>

      <p>
        <a href="https://www.gov.br/ds/downloads/assets" target="_blank" rel="noreferrer">
          Área de downloads ↗
        </a>
      </p>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.gov.br/ds/como-comecar/introducao' }

export default page
