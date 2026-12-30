import { Banner } from 'baseui/banner'
import { Alert } from 'baseui/icon'
import { Notification } from 'baseui/notification'
import { SnackbarElement } from 'baseui/snackbar'
import { SystemBanner } from 'baseui/system-banner'
import { Toast } from 'baseui/toast'
import { useState, type ReactNode } from 'react'
import { Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'

const cases = {
  acabou: ['Acabei de fazer algo', 'Snackbar', 'Confirma, pode oferecer desfazer e some sozinho.', <SnackbarElement focus={false} message="Viagem excluída" actionMessage="Desfazer" actionOnClick={() => {}} />],
  avisar: ['Algo aconteceu em paralelo', 'Toast', 'Aparece por cima, sem interromper. O tempo pausa com o mouse nele.', <Toast kind="positive">Recibo enviado</Toast>],
  assunto: ['Há algo a saber neste ponto', 'Notification', 'Fica junto do conteúdo e não some.', <Notification kind="warning">Há obras na sua rota.</Notification>],
  pagina: ['A página pede uma atitude', 'Banner', 'Título, texto e uma ação, no alto do assunto.', <Banner title="Confirme seu telefone" action={{ label: 'Confirmar', onClick: () => {} }}>O motorista usa esse número.</Banner>],
  sistema: ['Afeta o aplicativo inteiro', 'System banner', 'Faixa forte no topo de todas as telas.', <SystemBanner title="Sem conexão" kind="negative" artworkIcon={({ size }) => <Alert size={size} title="" />}>Tentando de novo…</SystemBanner>],
} satisfies Record<string, [string, string, string, ReactNode]>
type Case = keyof typeof cases

function Page() {
  const [value, setValue] = useState<Case>('acabou')
  const [, name, text, node] = cases[value]
  return (
    <>
      <p>
        São cinco componentes de aviso, e a dúvida é comum. Três perguntas resolvem: a que se refere, se precisa{' '}
        <b>ficar</b> e se pede uma <b>ação</b>.
      </p>

      <Section title="Qual é o caso?">
        <Segmented label="Situação" value={value} options={(Object.keys(cases) as Case[]).map((k): [Case, string] => [k, cases[k][0]])} onChange={setValue} />
        <p>
          <b>{name}.</b> {text}
        </p>
        <div className="info" style={{ padding: 24 }}>
          <div>{node}</div>
        </div>
      </Section>

      <Section title="Lado a lado">
        <Table
          head={['Componente', 'Fica?', 'Ação', 'Onde']}
          rows={[
            ['Snackbar', 'Some', 'Uma', 'Sobre a tela, em fila'],
            ['Toast', 'Some, se você definir o tempo', 'Evite', 'Sobre a tela'],
            ['Notification', 'Fica', 'Não', 'No conteúdo'],
            ['Banner', 'Fica', 'Uma', 'No conteúdo ou no topo da página'],
            ['System banner', 'Fica', 'Até duas', 'No topo do aplicativo'],
            ['Modal ou Dialog', 'Até responder', 'Sim', 'Bloqueia a tela'],
          ]}
        />
      </Section>

      <Section title="Como escrever">
        <Points
          items={[
            'Comece pelo que aconteceu; depois, o que fazer.',
            '“Não conseguimos cobrar o cartão. Tente outro.” é melhor que “Erro 402”.',
            'Sem culpar a pessoa e sem exclamação em erro.',
            'Botão com verbo: “Tentar de novo”, e não “OK”.',
          ]}
        />
        <p>O Base Web não publica um guia de escrita; estas quatro são recomendações nossas.</p>
      </Section>
    </>
  )
}

const doc: PageDoc = { Page, source: 'https://baseweb.design/components/snackbar/' }
export default doc
