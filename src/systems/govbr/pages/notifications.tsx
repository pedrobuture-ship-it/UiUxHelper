import { BrMessage } from '@govbr-ds/react-components'
import { Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  return (
    <>
      <p>Avise na medida da importância: quanto mais o aviso atrapalha, mais raro ele deve ser.</p>

      <Section title="Qual usar">
        <Table
          head={['Precisa de', 'Componente', 'Interrompe?']}
          rows={[
            ['Retorno de um campo', 'Message (feedback)', 'Não'],
            ['Condição da página ou resultado de ação', 'Message', 'Não'],
            ['Avisos pessoais para consultar depois', 'Notification', 'Não'],
            ['Consentimento de cookies', 'Cookiebar', 'Não'],
            ['Explicar um controle', 'Tooltip', 'Não'],
            ['Decisão antes de continuar', 'Modal', 'Sim'],
          ]}
        />
      </Section>

      <Section title="Um exemplo">
        <div style={{ maxWidth: 420 }}>
          <BrMessage status="success" title="Solicitação enviada." message="O protocolo chega por e-mail." />
        </div>
      </Section>

      <Section title="Boas práticas">
        <Points
          items={[
            'Diga o que houve e o que fazer agora.',
            'Deixe o aviso perto do que o causou.',
            'Erro que impede continuar não some sozinho.',
            'Não use Modal para o que cabe numa Message.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.gov.br/ds/components/message' }

export default page
