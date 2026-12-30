import { Button, Heading, Popover, Text } from '@primer/react'
import { useState } from 'react'
import { Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

function Bubble() {
  const [open, setOpen] = useState(true)
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 12, minHeight: 170 }}>
      <Button onClick={() => setOpen(true)}>Filtros salvos</Button>
      <Popover relative open={open} caret="top-left">
        <Popover.Content>
          <Heading as="h4" variant="small">
            Guarde suas buscas
          </Heading>
          <Text as="p">Salve um filtro e volte a ele com um clique.</Text>
          <Button size="small" onClick={() => setOpen(false)}>
            OK, entendi
          </Button>
        </Popover.Content>
      </Popover>
    </div>
  )
}

function Page() {
  return (
    <>
      <p>
        Apresentar um recurso novo é como abrir a caixa junto com a pessoa: <b>perto de onde ele mora</b>, no tamanho da
        importância dele e sempre com saída.
      </p>

      <Section title="Balão de apresentação">
        <Bubble />
        <Points
          items={[
            'Um por vez, com título e mensagem curta (umas duas linhas).',
            'Botão de dispensar com texto; ícone de fechar só na versão compacta.',
            'Não aponte para algo escondido nem tire a pessoa do que está fazendo.',
            'Link de “saiba mais” abre sem perder o trabalho.',
          ]}
        />
      </Section>

      <Section title="Começo, meio e fim">
        <Table
          head={['Momento', 'O que fazer', 'Com o quê']}
          rows={[
            ['Começo', 'Chamar a atenção', 'Balão, banner, estado vazio ou diálogo'],
            ['Meio', 'Guiar a tarefa', 'Formulário, lista de passos'],
            ['Fim', 'Confirmar que acabou', 'Banner curto'],
          ]}
        />
      </Section>

      <Section title="Campanha com prazo">
        <Points
          items={[
            'Defina o gatilho, o número máximo de dias e de exibições.',
            'Dispensou, não volta, nem em outra tela.',
            'No máximo dois avisos ao mesmo tempo na página.',
          ]}
        />
      </Section>
    </>
  )
}

export default { Page, source: 'https://primer.style/product/ui-patterns/feature-onboarding/' } satisfies PageDoc
