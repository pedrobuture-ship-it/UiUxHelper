import { Cards, Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Compare } from '../../usage'

function Page() {
  return (
    <>
      <p>
        Handoff é a passagem da pessoa de uma parte do fluxo para outra, no mesmo app ou entre apps. A página oficial
        trata principalmente das passagens conduzidas pelo Copilot.
      </p>

      <Section title="Princípios">
        <Cards
          items={[
            { title: 'Guiar sem atrito', text: 'Avisar quando a tarefa pode ou deve continuar em outro lugar.' },
            { title: 'Manter o contexto', text: 'Levar o que é preciso, deixar o resto, e marcar o caminho de volta.' },
            { title: 'Unificar', text: 'Passagens iguais em todo lugar, com chamadas claras que deixam a pessoa no controle.' },
          ]}
        />
      </Section>

      <Section title="O que a IA faz na passagem">
        <Points
          items={[
            'Entende o conteúdo: estrutura, propósito e pontos principais.',
            'Transforma: um esboço em slides, um gráfico em tabela.',
            'Melhora: formatação, tom, resumo ou expansão.',
            'Guia: sugere o melhor app, mostra prévias e ajustes opcionais.',
            'Aprende as preferências da pessoa.',
          ]}
        />
      </Section>

      <Section title="Intenção">
        <Table
          head={['Intenção', 'Sinal', 'Resposta']}
          rows={[
            ['Forte', 'Objetivo específico', 'Agir sem pedir esclarecimento.'],
            ['Meio formada', 'Explorando, com alguma estrutura', 'Ajudar a chegar ao objetivo.'],
            ['Solta', 'Buscando ideias', 'Mostrar possibilidades e explicar o que sabe fazer.'],
          ]}
        />
      </Section>

      <Section title="Onde a passagem aparece">
        <Table
          head={['Padrão', 'O que é']}
          rows={[
            ['Resposta no chat', 'Qualquer saída dentro da conversa.'],
            ['Artefato', 'Resposta rica, editável e interativa, criada no chat.'],
            ['Entidade', 'Um arquivo do Microsoft 365 mostrado no chat.'],
            ['Lado a lado', 'Conversa e arquivo abertos juntos, com edição total, parcial ou só leitura.'],
            ['Módulo embutido', 'Chamadas para ação dentro de páginas de IA.'],
          ]}
        />
      </Section>

      <Section title="Qual verbo usar">
        <Table
          head={['Chamada', 'Quando']}
          rows={[
            ['Criar (em [app])', 'Fazer algo novo a partir do conteúdo atual.'],
            ['Abrir em…', 'O conteúdo já existe e muda pouco ou nada.'],
            ['Continuar em [app]', 'Seguir onde há recursos mais completos.'],
            ['Experimentar em [app]', 'Testar, brincar, sem compromisso.'],
          ]}
        />
      </Section>

      <Section title="Mensagens do sistema">
        <p>Em terceira pessoa, uma frase com ponto final, curta, dizendo o que foi feito e onde. Aparecem na saída e na chegada.</p>
        <Compare
          good={{ caption: 'Ação, objeto e lugar.', node: <span>O Copilot criou um rascunho no Word.</span> }}
          bad={{ caption: 'Não dá para achar o caminho de volta.', node: <span>Pronto, fiz para você!</span> }}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://fluent2.microsoft.design/handoffs' }
export default page
