import { App, Button, Flex } from 'antd'
import { useState } from 'react'
import { Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'

const cases = {
  success: { label: 'Deu certo', where: 'Mensagem curta, ou diálogo se for um resultado importante. Depois de um processo longo, uma página com detalhes.' },
  error: { label: 'Falhou', where: 'Alert na página, erro no campo, diálogo se for grave, ou notificação se exige decisão.' },
  background: { label: 'Terminou em segundo plano', where: 'Notificação; para muitas, uma central de notificações.' },
}
type Case = keyof typeof cases

function Demo({ which }: { which: Case }) {
  const { message, notification, modal } = App.useApp()
  return (
    <Flex gap={8} wrap>
      <Button onClick={() => (which === 'error' ? message.error('Não foi possível salvar') : message.success('Salvo'))}>Mensagem</Button>
      <Button onClick={() => (which === 'error' ? modal.error({ title: 'Não foi possível salvar', content: 'Confira a conexão e tente de novo.' }) : modal.success({ title: 'Pedido enviado' }))}>Diálogo</Button>
      <Button onClick={() => notification[which === 'error' ? 'error' : 'success']({ title: which === 'error' ? 'A importação falhou' : 'Importação concluída' })}>Notificação</Button>
    </Flex>
  )
}

function Page() {
  const [which, setWhich] = useState<Case>('success')

  return (
    <>
      <p>
        O retorno diz <b>o que está acontecendo, o que aconteceu e o que fazer</b>. Necessário, positivo e imediato, sem
        exagero: se o resultado já está à vista, dispense o aviso.
      </p>

      <Section title="Escolha pelo caso">
        <Segmented<Case> label="Situação" value={which} options={Object.entries(cases).map(([v, c]) => [v as Case, c.label])} onChange={setWhich} />
        <p>{cases[which].where}</p>
        <Demo which={which} />
      </Section>

      <Section title="Peso de cada um">
        <Table
          head={['Forma', 'Interrompe?', 'Some sozinha?']}
          rows={[
            ['Texto no campo', 'Não', 'Não: fica até corrigir'],
            ['Alert', 'Não', 'Não'],
            ['message', 'Não', 'Sim, em 3 segundos'],
            ['notification', 'Não', 'Sim, em 4,5 segundos (ajustável)'],
            ['Popconfirm', 'Pouco', 'Não'],
            ['Modal', 'Sim', 'Não'],
          ]}
        />
        <Points items={['Falha importante não deve depender de uma mensagem que some.', 'Diálogo é o recurso mais forte: só para o importante e que pede ação.']} />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://ant.design/docs/spec/feedback' }

export default page
