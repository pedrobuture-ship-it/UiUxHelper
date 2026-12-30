import { Button, Empty } from 'antd'
import { useState } from 'react'
import { Points, Section, Segmented } from '../../page'
import type { PageDoc } from '../../types'

const cases = {
  first: { label: 'Primeiro uso', text: 'Você ainda não tem projetos. Um projeto junta tarefas e prazos da equipe.', action: 'Criar o primeiro projeto' },
  done: { label: 'Tudo concluído', text: 'Nenhuma tarefa pendente. Bom trabalho!', action: '' },
  none: { label: 'Sem dados', text: 'Nenhum pedido em março.', action: 'Ver todos os meses' },
}
type Case = keyof typeof cases

function Page() {
  const [which, setWhich] = useState<Case>('first')
  const current = cases[which]

  return (
    <>
      <p>
        Um espaço vazio precisa <b>explicar por que está assim</b> e, quando fizer sentido, mostrar a saída.
      </p>

      <Section title="Três situações">
        <Segmented<Case> label="Situação" value={which} options={Object.entries(cases).map(([v, c]) => [v as Case, c.label])} onChange={setWhich} />
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={current.text}>
          {current.action && <Button type="primary">{current.action}</Button>}
        </Empty>
      </Section>

      <Section title="O que muda em cada uma">
        <Points
          items={[
            <><b>Primeiro uso:</b> diga para que serve, ofereça ajuda e a ação inicial. Em processos complexos, mostre as etapas.</>,
            <><b>Concluído ou limpo:</b> a pessoa esvaziou de propósito; basta informar.</>,
            <><b>Sem dados:</b> figura e frase; a ação depende do contexto.</>,
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://ant.design/docs/spec/research-empty' }

export default page
