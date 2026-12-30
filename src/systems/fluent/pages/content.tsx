import { Button, Link } from '@fluentui/react-components'
import { Cards, Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Compare } from '../../usage'

function Page() {
  return (
    <>
      <p>Escrever a interface é dar a informação que a pessoa precisa, na hora em que precisa.</p>

      <Section title="Antes de escrever">
        <Cards
          items={[
            { title: 'Quem vai ler?', text: 'Pode ser amplo, como “desenvolvedores”, mas quanto mais específico, melhor.' },
            { title: 'O que quer fazer?', text: 'O objetivo define o que entra e o que sai.' },
            { title: 'Como está se sentindo?', text: 'Ansiosa, confusa, aliviada por terminar. O tom acompanha: amigável num painel, direto num menu.' },
          ]}
        />
      </Section>

      <Section title="Três regras">
        <Compare
          good={{ caption: 'Simples e direto ao ponto.', node: <span>Salve para não perder as alterações.</span> }}
          bad={{ caption: 'Rodeios e palavras sobrando.', node: <span>Informamos que se faz necessário efetuar o salvamento, a fim de evitar eventuais perdas.</span> }}
        />
        <Compare
          good={{ caption: 'Fala com a pessoa, na voz ativa.', node: <span>Você enviou o orçamento.</span> }}
          bad={{ caption: 'Voz passiva e distante.', node: <span>O orçamento foi enviado pelo usuário.</span> }}
        />
        <Compare
          good={{ caption: 'O link diz para onde leva.', node: <Link href="#/fluent/content">Ver as regras de escrita</Link> }}
          bad={{ caption: 'Fora do contexto, “aqui” não diz nada.', node: <span>Clique <Link href="#/fluent/content">aqui</Link>.</span> }}
        />
        <Compare
          good={{ caption: 'Sem ponto nem exclamação no botão.', node: <Button appearance="primary">Criar conta</Button> }}
          bad={{ caption: 'Pontuação demais.', node: <Button appearance="primary">Criar conta!!</Button> }}
        />
      </Section>

      <Section title="Boas práticas">
        <Points
          items={[
            'Verbos no presente.',
            'Voz passiva só para não ter que dizer “nós”, ou quando a ação importa mais que o autor.',
            'Trate por “você”. Evite “eu” e “nós”, a não ser no ponto de vista de quem lê.',
            'Use títulos como um sumário: quem pula o título pula o texto.',
            'Traduza o jargão.',
            'Na dúvida, não pontue. Ponto final só em frases completas, nunca em títulos, botões, rótulos e listas; interrogação sempre; exclamação só para comemorar.',
            'Evite “acima”, “abaixo”, “à direita”: supõem que a pessoa vê, e traduzem mal.',
            'Dê texto alternativo a ícones e imagens ilustrativas.',
          ]}
        />
      </Section>

      <Section title="Maiúsculas por plataforma">
        <Table
          head={['Plataforma', 'Padrão', 'Exemplo']}
          rows={[
            ['Web, Windows e Android', 'Só a primeira letra e nomes próprios', 'Adicionar ao carrinho'],
            ['iOS e macOS', 'Cada palavra, menos artigos e “e”/“ou”', 'Adicionar ao Carrinho'],
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://fluent2.microsoft.design/content-design' }
export default page
