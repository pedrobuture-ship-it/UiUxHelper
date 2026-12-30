import { useState } from 'react'
import { Button, Empty } from 'tdesign-react'
import { Points, Section, Segmented } from '../../page'
import type { PageDoc } from '../../types'

const cases = {
  'Primeiro uso': { type: 'empty', title: 'Nenhum projeto ainda', description: 'Crie o primeiro para começar.', action: 'Criar projeto' },
  'Busca sem resultado': { type: 'empty', title: 'Nada encontrado', description: 'Tente outra palavra ou tire um filtro.', action: 'Limpar filtros' },
  Falha: { type: 'fail', title: 'Não foi possível carregar', description: 'Confira a conexão e tente de novo.', action: 'Tentar de novo' },
  'Sem conexão': { type: 'network-error', title: 'Você está sem internet', description: 'Os dados voltam quando a rede voltar.', action: 'Recarregar' },
  Manutenção: { type: 'maintenance', title: 'Em manutenção', description: 'Volte em alguns minutos.', action: 'Avisar quando voltar' },
} as const
type Case = keyof typeof cases

function Page() {
  const [which, setWhich] = useState<Case>('Primeiro uso')
  const { type, title, description, action } = cases[which]

  return (
    <>
      <p>
        Uma tela vazia não deve só dizer que está vazia: o guia pede que ela <b>sugira o próximo passo</b>, em no máximo duas
        linhas que a pessoa entenda.
      </p>

      <Section title="Casos comuns">
        <Segmented label="Situação" value={which} options={Object.keys(cases) as Case[]} onChange={setWhich} />
        <Empty type={type} title={title} description={description} action={<Button>{action}</Button>} />
      </Section>

      <Section title="Na prática">
        <Points
          items={[
            'Diferencie “nunca teve” de “o filtro escondeu” e de “deu erro”.',
            'Ofereça uma ação que resolva; se não houver, diga o que esperar.',
            'A ilustração é apoio: a mensagem precisa funcionar sem ela.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://tdesign.tencent.com/react/components/empty' }

export default page
