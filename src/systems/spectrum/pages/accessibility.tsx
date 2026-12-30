import { Button, TextField, TooltipTrigger, Tooltip, ActionButton } from '@react-spectrum/s2'
import Delete from '@react-spectrum/s2/icons/Delete'
import { Cards, Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Live } from '../demo'

function Page() {
  return (
    <>
      <p>
        O guia de design inclusivo parte de que as pessoas enxergam, ouvem, se movem, se concentram e entendem de jeitos diferentes. Os componentes do React
        Spectrum usam o <b>React Aria</b>, que cuida de teclado, foco e leitor de tela; rótulos, textos e ordem continuam sendo seus.
      </p>

      <Section title="Boas práticas">
        <Cards
          items={[
            { title: 'Nada é perfeito', text: 'Ajude no contexto, previna o erro e, quando ele acontecer, diga como resolver.' },
            { title: 'Deixe espaço para adaptar', text: 'Alvos grandes, tudo rotulado, uso por mouse, teclado, toque, caneta e voz, e telas de até 320 px de largura.' },
            { title: 'Dê escolha', text: 'Respeite as preferências do sistema e permita fazer qualquer tarefa só com o teclado, numa ordem lógica.' },
            { title: 'Sem distrações', text: 'Nada de animação ao lado de parágrafos, e um jeito de desligar o que não for necessário.' },
            { title: 'Seja consistente', text: 'Componentes e atalhos comuns para tarefas comuns.' },
            { title: 'Inclua quem fica de fora', text: 'Teste e crie junto com pessoas de capacidades diversas.' },
            { title: 'Documente', text: 'Atalhos e recursos de acessibilidade fáceis de achar na ajuda do produto.' },
          ]}
        />
      </Section>

      <Section title="Contraste">
        <Table
          head={['O quê', 'Mínimo citado pelo guia']}
          rows={[
            ['Texto pequeno', '4,5:1'],
            ['Componentes ativos e gráficos que informam', '3:1 contra o que está ao lado'],
            ['Desativados, enfeites, logotipos e o que a pessoa define', 'isentos'],
          ]}
        />
      </Section>

      <Section title="Nomes para o que não tem texto">
        <p>
          Botão só com ícone precisa de <code>aria-label</code>; uma dica ajuda quem enxerga. Passe o mouse ou chegue com Tab:
        </p>
        <Live>
          <TooltipTrigger>
            <ActionButton aria-label="Excluir rascunho">
              <Delete />
            </ActionButton>
            <Tooltip>Excluir rascunho</Tooltip>
          </TooltipTrigger>
          <TextField label="E-mail" description="Usamos só para enviar o recibo." />
          <Button variant="secondary">Enviar recibo</Button>
        </Live>
      </Section>

      <Section title="Conferir antes de publicar">
        <Points
          items={[
            'Percorra a tela inteira com Tab, Shift+Tab, setas, Enter, Espaço e Esc.',
            'Não se refira a um objeto só pela cor ou pela posição: use o nome.',
            'Teste o modo de alto contraste do Windows.',
            'Nada pisca mais de três vezes por segundo.',
            'Evite botões de “limpar” formulário e permita salvar para voltar depois.',
            'Dê texto alternativo curto às imagens; as decorativas ficam com alt vazio.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://spectrum.adobe.com/foundations/inclusivity/inclusive-design' }

export default page
