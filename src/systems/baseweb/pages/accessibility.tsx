import { Input } from 'baseui/input'
import { FormControl } from 'baseui/form-control'
import { Button } from 'baseui/button'
import { Delete } from 'baseui/icon'
import { Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Compare } from '../../usage'

const Page = () => (
  <>
    <p>
      Boa parte da acessibilidade já vem nos componentes: papéis ARIA, foco e teclado. O que sobra para você é o que só
      você sabe, os <b>nomes</b> e os <b>textos</b>.
    </p>

    <Section title="O que já vem pronto">
      <Table
        head={['Componente', 'Já faz']}
        rows={[
          ['Modal e Dialog', 'Leva o foco para dentro, prende enquanto aberto e devolve ao fechar'],
          ['Tabs', 'Setas trocam de aba; Tab entra no conteúdo'],
          ['Tree view', 'Setas percorrem, abrem e fecham os níveis'],
          ['Drag and drop list', 'Espaço pega e solta; setas movem'],
          ['Toast', 'É anunciado sozinho, e o tempo pausa com o mouse ou o foco nele'],
          ['Heading', 'Escolhe o nível do título pela posição na página'],
        ]}
      />
    </Section>

    <Section title="O que é com você">
      <Compare
        good={{ caption: 'Rótulo visível, ligado ao campo.', node: <div><FormControl label="E-mail"><Input placeholder="nome@exemplo.com" /></FormControl></div> }}
        bad={{ caption: 'O placeholder some ao digitar.', node: <div><Input aria-label="Exemplo sem rótulo visível" placeholder="E-mail" /></div> }}
      />
      <Compare
        good={{ caption: 'aria-label diz a ação.', node: <div><Button shape="square" kind="secondary" aria-label="Remover parada"><Delete size={20} title="" /></Button></div> }}
        bad={{ caption: 'O leitor de tela lê o nome do ícone, em inglês.', node: <div><Button shape="square" kind="secondary"><Delete size={20} /></Button></div> }}
      />
    </Section>

    <Section title="Confira sempre">
      <Points
        items={[
          'Dá para fazer tudo só com o teclado? O foco aparece em cada passo?',
          'Cor nunca sozinha: acompanhe de texto ou ícone.',
          'Ao trocar cores do tema, refaça as contas de contraste: 4,5:1 no texto e 3:1 nas bordas de controles.',
          'Textos internos vêm em inglês; traduza com o LocaleProvider.',
          'Toast com ação não pode sumir sozinho.',
          'Quem usa overrides para trocar uma peça precisa repassar os atributos ARIA que ela recebe.',
        ]}
      />
      <p>O Base Web não tem uma página geral sobre o tema: este resumo junta o que está na documentação dos componentes e as regras do WCAG.</p>
    </Section>
  </>
)

const doc: PageDoc = { Page, source: 'https://baseweb.design/components/modal/' }
export default doc
