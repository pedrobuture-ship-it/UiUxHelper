import { Button, Flex, Input, theme } from 'antd'
import { Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

const tokens = [
  ['colorPrimary', 'Repouso'],
  ['colorPrimaryHover', 'Mouse por cima'],
  ['colorPrimaryActive', 'Pressionado'],
  ['colorBgContainerDisabled', 'Fundo desativado'],
  ['colorTextDisabled', 'Texto desativado'],
  ['colorPrimaryBorder', 'Contorno de foco'],
  ['colorError', 'Erro'],
  ['colorWarning', 'Alerta'],
] as const

function Page() {
  const { token } = theme.useToken()
  return (
    <>
      <p>
        Cada componente responde ao que acontece: <b>mouse, clique, foco, carregamento, desativação e validação</b>. As cores
        desses estados saem dos tokens.
      </p>

      <Section title="Experimente">
        <p>Passe o mouse, clique e percorra com Tab.</p>
        <Flex gap={8} wrap>
          <Button type="primary">Primário</Button>
          <Button>Padrão</Button>
          <Button loading>Processando</Button>
          <Button type="primary" disabled>
            Desativado
          </Button>
        </Flex>
        <Flex gap={8} wrap style={{ marginTop: 12 }}>
          <Input aria-label="Normal" placeholder="Normal" style={{ width: 160 }} />
          <Input aria-label="Com alerta" status="warning" defaultValue="Confira" style={{ width: 160 }} />
          <Input aria-label="Com erro" status="error" defaultValue="Inválido" style={{ width: 160 }} />
          <Input aria-label="Desativado" disabled defaultValue="Desativado" style={{ width: 160 }} />
        </Flex>
      </Section>

      <Section title="Tokens">
        <Table
          head={['Estado', 'Token', '']}
          rows={tokens.map(([name, state]) => [
            state,
            <code>{name}</code>,
            <span style={{ display: 'inline-block', width: 40, height: 16, background: token[name], border: `1px solid ${token.colorBorder}`, borderRadius: 4 }} />,
          ])}
        />
      </Section>

      <Section title="Cuidados">
        <Points
          items={[
            'Desativado sem explicação frustra: diga o que falta.',
            'Erro e alerta pedem texto; a borda colorida não basta.',
            'Não remova o contorno de foco.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://ant.design/docs/react/customize-theme' }

export default page
