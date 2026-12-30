import { BrButton, BrTooltip } from '@govbr-ds/react-components'
import { Cards, Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  return (
    <>
      <p>
        <b>Ajuda</b> responde dúvidas para a pessoa concluir a tarefa. <b>Comunicação</b> é o caminho de volta: o que ela
        acha do serviço.
      </p>

      <Section title="Três tipos de ajuda">
        <Cards
          items={[
            { title: 'Global', text: 'O manual do sistema inteiro, sempre à mão.' },
            { title: 'Contextual', text: 'Um trecho ligado ao que está na tela, sem sair dela.' },
            { title: 'Não solicitada', text: 'Aparece sozinha no primeiro uso ou quando algo muda.' },
          ]}
        />
      </Section>

      <Section title="Ajuda contextual">
        <p>O ponto de interrogação é o sinal que as pessoas já reconhecem.</p>
        <BrTooltip title="É o número que aparece no seu comprovante." place="right">
          <BrButton circle secondary icon="question" aria-label="Ajuda sobre o protocolo" />
        </BrTooltip>
      </Section>

      <Section title="Ouvir as pessoas">
        <Table
          head={['Retorno', 'Para que serve']}
          rows={[
            ['Sugestão', 'Costuma vir de quem usa muito e conhece o serviço.'],
            ['Problema', 'Algo que não funcionou.'],
            ['Dúvida', 'Mostra onde o texto ou o fluxo não explicam.'],
            ['Elogio', 'Diz o que preservar.'],
          ]}
        />
        <Points
          items={[
            'Use um ícone de balão de comentário para o canal de retorno.',
            'Pergunte depois de um lançamento, de uma mudança de tela ou de um fluxo novo.',
            'Oferecer a versão antiga e a nova por um tempo também mostra o que as pessoas preferem.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.gov.br/ds/padroes/design/ajuda-comunicacao' }

export default page
