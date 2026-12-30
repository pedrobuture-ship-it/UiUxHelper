import { theme } from 'antd'
import { Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  const { token } = theme.useToken()
  const layers = [
    ['0', 'No chão', 'Campos de texto', 'none'],
    ['1', 'Baixa', 'Cartão ao passar o mouse', token.boxShadowTertiary],
    ['2', 'Média', 'Menus suspensos', token.boxShadowSecondary],
    ['3', 'Alta', 'Diálogos, que se movem sem depender do resto', token.boxShadow],
  ]

  return (
    <>
      <p>
        A sombra diz a <b>altura</b>: quanto mais alto o elemento, maior e mais suave. Desde a geração 5 há dois estilos de
        uso comum, um discreto (na página) e um forte (em popups).
      </p>

      <Section title="Quatro alturas">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 28, padding: 12, background: token.colorBgLayout, borderRadius: token.borderRadiusLG }}>
          {layers.map(([n, name, , shadow]) => (
            <div key={n} style={{ width: 130, height: 90, display: 'grid', placeItems: 'center', background: token.colorBgElevated, borderRadius: token.borderRadiusLG, boxShadow: shadow }}>
              {n} · {name}
            </div>
          ))}
        </div>
        <Table head={['Camada', 'Exemplo']} rows={layers.map(([n, name, use]) => [`${n} · ${name}`, use])} />
      </Section>

      <Section title="Tokens">
        <Table
          head={['Token', 'Uso', 'Valor neste tema']}
          rows={[
            [<code>boxShadowTertiary</code>, 'Na página, como num cartão sem borda', <code>{token.boxShadowTertiary}</code>],
            [<code>boxShadowSecondary</code>, 'Popups, como o Dropdown', <code>{token.boxShadowSecondary}</code>],
            [<code>boxShadow</code>, 'Popups, como o Modal', <code>{token.boxShadow}</code>],
          ]}
        />
      </Section>

      <Section title="Direção">
        <Points
          items={[
            'Para baixo: o caso comum.',
            'Para cima: barras presas à base.',
            'Para os lados: painéis laterais, gavetas e colunas fixas de tabela.',
            'No escuro a sombra quase não aparece: o fundo mais claro (colorBgElevated) ajuda a separar.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://ant.design/docs/spec/shadow' }

export default page
