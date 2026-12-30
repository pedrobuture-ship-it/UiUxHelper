import { Button, Result } from 'antd'
import { useState } from 'react'
import { Points, Section, Segmented } from '../../page'
import type { PageDoc } from '../../types'

const cases = {
  success: { status: 'success', title: 'Pedido enviado', sub: 'O número é 2026-014.', actions: ['Ver pedido', 'Novo pedido'] },
  403: { status: 403, title: 'Sem permissão', sub: 'Peça acesso a quem administra a conta.', actions: ['Voltar ao início'] },
  404: { status: 404, title: 'Página não encontrada', sub: 'O endereço mudou ou o item foi removido.', actions: ['Voltar ao início'] },
  500: { status: 500, title: 'O servidor falhou', sub: 'Não foi você. Tente de novo em instantes.', actions: ['Tentar de novo', 'Voltar ao início'] },
} as const
type Case = keyof typeof cases

function Page() {
  const [which, setWhich] = useState<`${Case}`>('success')
  const current = cases[which as unknown as Case]

  return (
    <>
      <p>
        Páginas de <b>resultado</b> e de <b>exceção</b> fecham um assunto. São o retorno mais forte que existe: use só quando
        a atenção é mesmo necessária.
      </p>

      <Section title="Modelos">
        <Segmented label="Caso" value={which} options={[['success', 'Sucesso'], ['403', '403'], ['404', '404'], ['500', '500']]} onChange={setWhich} />
        <Result
          status={current.status}
          title={current.title}
          subTitle={current.sub}
          extra={current.actions.map((a, i) => (
            <Button key={a} type={i === 0 ? 'primary' : 'default'}>
              {a}
            </Button>
          ))}
        />
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'Título no formato "objeto + ação + resultado", ou "ação + resultado".',
            'No máximo duas ações.',
            'Só o que a operação gerou; validação fica no formulário.',
            'Se redirecionar sozinho após o sucesso (3 a 5 segundos), avise no botão principal.',
            'Em erro: o que houve, o código se ajudar, e como sair dali.',
          ]}
        />
      </Section>

      <Section title="Outras exceções">
        <Points
          items={[
            'Navegador incompatível: se não atrapalha muito, um aviso global e a pessoa segue.',
            'Falha de carga: diga e ofereça tentar de novo.',
            'Pense nos estados parciais: uma parte da página pode falhar e o resto funcionar.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://ant.design/docs/spec/research-exception' }

export default page
