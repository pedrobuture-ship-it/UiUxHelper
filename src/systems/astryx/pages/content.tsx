import { Points, Section, Table } from '../../page'
import { Compare } from '../../usage'
import type { PageDoc } from '../../types'
import { Button } from '@astryxdesign/core/Button'
import { HStack } from '@astryxdesign/core/Stack'

function Page() {
  return (
    <>
      <p>
        Não encontramos na documentação do Astryx um guia separado de voz e tom. As recomendações de texto abaixo estão
        espalhadas pelas páginas dos componentes e foram reunidas aqui.
      </p>

      <Section title="Botões dizem a ação">
        <Compare
          good={{ caption: 'O verbo conta o que vai acontecer.', node: <HStack gap={2}><Button label="Excluir projeto" variant="destructive" /><Button label="Manter" /></HStack> }}
          bad={{ caption: '“OK” não diz o quê.', node: <HStack gap={2}><Button label="OK" variant="primary" /><Button label="Cancelar" /></HStack> }}
        />
      </Section>

      <Section title="Por lugar">
        <Table
          head={['Onde', 'Como escrever', 'Exemplo']}
          rows={[
            ['Toast', 'Poucas palavras sobre o que aconteceu', 'Alterações salvas'],
            ['Banner', 'Título curto, direto', 'Pagamento recusado'],
            ['Diálogo de confirmação', 'A consequência na descrição e a ação no botão', 'Excluir projeto'],
            ['Tela vazia', 'O que está vazio, por quê e o próximo passo', 'Nenhum pedido neste mês'],
            ['Selo (Badge)', 'Uma ou duas palavras', 'Falhou'],
            ['Trilha', 'Curto e igual ao título da página', 'Ajustes'],
            ['Aba', 'Curto e descritivo', 'Membros'],
            ['Aviso de sistema no chat', 'Uma frase', 'Davi entrou na conversa'],
          ]}
        />
      </Section>

      <Section title="Regras gerais">
        <Points
          items={[
            'Diga em texto o que a cor ou o ícone sugerem.',
            'Informação essencial não fica só em dica ou em aviso que some.',
            'Um texto que se repete em toda linha não informa: tire ou mostre só a exceção.',
            'Lembre que o texto traduzido costuma ficar mais longo: não aperte o leiaute.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://astryx.atmeta.com/components' }

export default page
