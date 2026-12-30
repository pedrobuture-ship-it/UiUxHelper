import { Button, Link, TextInput } from '@primer/react'
import { Cards, Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  return (
    <>
      <p>
        O alvo do GitHub é a <b>WCAG 2.2 nível AA</b>. Os tokens de cor resolvem boa parte do contraste; o resto, como
        ordem de foco, nomes e textos, continua sendo trabalho de quem monta a tela.
      </p>

      <Section title="Para quem se projeta">
        <Cards
          items={[
            { title: 'Visão', text: 'Cegueira, baixa visão, daltonismo.' },
            { title: 'Cognição', text: 'Atenção, memória, leitura, raciocínio.' },
            { title: 'Mobilidade', text: 'Tudo que afeta o movimento.' },
            { title: 'Audição', text: 'Da perda leve à surdez.' },
          ]}
        />
        <p>Cada uma pode ser permanente, temporária (um braço quebrado) ou da situação (sol na tela, lugar barulhento).</p>
      </Section>

      <Section title="Contraste mínimo">
        <Table head={['O quê', 'Contraste']} rows={[['Texto normal', '4,5 : 1'], ['Texto grande (18 pt, ou 14 pt em negrito)', '3 : 1'], ['Ícones, bordas de controle e gráficos', '3 : 1'], ['Controles desativados', 'sem exigência']]} />
        <p>E nunca só a cor: repita a informação com texto, ícone ou forma.</p>
      </Section>

      <Section title="Teste com o teclado">
        <p>Clique no primeiro campo e siga com Tab e Shift + Tab.</p>
        <div className="row">
          <TextInput aria-label="Buscar" placeholder="Buscar" />
          <Button>Filtrar</Button>
          <Link href="#/primer/accessibility" inline>Limpar filtros</Link>
        </div>
        <Points
          items={[
            'Tudo que funciona com o mouse precisa funcionar com o teclado.',
            'O foco é sempre visível; nunca tire o contorno sem pôr outro (use :focus-visible).',
            'A ordem segue a leitura da página.',
            'Ao abrir um diálogo o foco entra nele; ao fechar, volta de onde saiu.',
            'Ao apagar um item, leve o foco para um lugar que faça sentido.',
          ]}
        />
      </Section>

      <Section title="Palavras também contam">
        <Points
          items={[
            'Texto de link diz o destino; “clique aqui” não serve.',
            'Todo campo tem rótulo visível; placeholder não é rótulo.',
            'Ícone sozinho num botão precisa de nome acessível.',
          ]}
        />
      </Section>
    </>
  )
}

export default { Page, source: 'https://primer.style/accessibility/' } satisfies PageDoc
