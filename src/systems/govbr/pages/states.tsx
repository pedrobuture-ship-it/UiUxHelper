import { BrButton, BrInput, BrMessage } from '@govbr-ds/react-components'
import { Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  return (
    <>
      <p>
        Estado é a resposta visual de um elemento. Pode ser sutil, mas tem de ser <b>claro</b> e igual em todo lugar.
      </p>

      <Section title="Interação">
        <p>Passe o mouse, aperte, use o Tab.</p>
        <div className="row">
          <BrButton primary>Normal</BrButton>
          <BrButton secondary>Secundário</BrButton>
          <BrButton primary disabled>
            Desativado
          </BrButton>
        </div>
        <Table
          head={['Estado', 'Como aparece']}
          rows={[
            ['Ponteiro por cima', 'Película de 16% (30% no fundo escuro).'],
            ['Pressionado', 'Película de 45% (65% no fundo escuro).'],
            ['Foco', 'Contorno tracejado dourado de 4px.'],
            ['Selecionado', 'Preenchimento azul.'],
            ['Desativado', '45% de opacidade, sem interação.'],
            ['Arrastado', 'Cursor de agarrar e superfície elevada.'],
          ]}
        />
      </Section>

      <Section title="Aviso">
        <p>Sempre cor e ícone juntos.</p>
        <div className="stack" style={{ maxWidth: 360 }}>
          <BrMessage category="feedback" status="success" message="Dados salvos." />
          <BrMessage category="feedback" status="warning" message="Falta um documento." />
          <BrMessage category="feedback" status="danger" message="Data inválida." />
          <BrMessage category="feedback" status="info" message="O prazo termina sexta." />
          <BrInput label="E-mail" status="danger" feedbackText="Falta o @ no endereço." placeholder="nome@exemplo.org" />
        </div>
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'Um estado herda o visual dos anteriores; em conflito, o mais recente vence.',
            'Sobre fundo escuro, confira de novo o contraste.',
            'Desativado foge da regra de contraste, então não esconda nele informação importante.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.gov.br/ds/fundamentos-visuais/estados' }

export default page
