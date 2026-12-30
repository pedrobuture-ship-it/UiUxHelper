import { Banner } from '@primer/react'
import { InlineMessage } from '@primer/react/experimental'
import { useState } from 'react'
import { Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'

const states = {
  info: { name: 'Informação', title: 'Este repositório usa acesso único', use: 'Contexto que muda a tela ou convida a agir.' },
  warning: { name: 'Atenção', title: 'Mudar o nome quebra links antigos', use: 'Possível problema ou efeito colateral.' },
  critical: { name: 'Crítico', title: 'Não foi possível excluir o branch', use: 'Falha, erro de formulário, risco de perda.' },
  success: { name: 'Sucesso', title: 'Issue #21 criada', use: 'Deu certo, e não dá para perceber de outro jeito.' },
  upsell: { name: 'Plano', title: 'Regras avançadas estão no plano Equipe', use: 'Recurso de um plano pago.' },
}
type State = keyof typeof states

function Page() {
  const [state, setState] = useState<State>('info')
  const [where, setWhere] = useState<'banner' | 'inline'>('banner')
  const current = states[state]

  return (
    <>
      <p>
        O Primer tem dois componentes de mensagem: <b>Banner</b>, para a página ou a seção, e <b>InlineMessage</b>, ao
        lado da ação. A escolha depende do estado, de onde vem a mensagem e da importância dela.
      </p>

      <Section title="Monte a mensagem">
        <Segmented label="Estado" value={state} options={Object.entries(states).map(([v, s]) => [v as State, s.name])} onChange={setState} />
        <Segmented label="Lugar" value={where} options={[['banner', 'Topo da seção'], ['inline', 'Junto à ação']]} onChange={setWhere} />
        <p>{current.use}</p>
        {where === 'banner' ? (
          <Banner variant={state} title={current.title} />
        ) : state === 'success' || state === 'warning' || state === 'critical' ? (
          <InlineMessage variant={state}>{current.title}</InlineMessage>
        ) : (
          <p>Para este estado use o Banner: o InlineMessage cobre sucesso, atenção, crítico e indisponível.</p>
        )}
      </Section>

      <Section title="Origem">
        <Table
          head={['Tipo', 'De onde vem', 'Como mostrar']}
          rows={[
            ['Sistema', 'Do próprio serviço, sem ação da pessoa', 'Banner que fica até resolver'],
            ['Retorno', 'Resultado de uma ação', 'InlineMessage perto da ação, ou Banner'],
            ['Aviso de contexto', 'Algo útil de saber agora', 'Banner informativo ou InlineMessage'],
          ]}
        />
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'Quanto mais perto da causa, melhor.',
            'Sucesso com moderação: se a tela já mostra o resultado, não anuncie.',
            'Num diálogo, a mensagem aparece dentro dele, abaixo do título.',
            'Evite toasts: somem sozinhos e escapam de quem usa leitor de tela ou zoom.',
          ]}
        />
      </Section>
    </>
  )
}

export default { Page, source: 'https://primer.style/product/ui-patterns/notification-messaging/' } satisfies PageDoc
