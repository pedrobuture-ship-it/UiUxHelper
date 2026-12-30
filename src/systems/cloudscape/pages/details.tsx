import BreadcrumbGroup from '@cloudscape-design/components/breadcrumb-group'
import Button from '@cloudscape-design/components/button'
import Container from '@cloudscape-design/components/container'
import Header from '@cloudscape-design/components/header'
import KeyValuePairs from '@cloudscape-design/components/key-value-pairs'
import Link from '@cloudscape-design/components/link'
import SpaceBetween from '@cloudscape-design/components/space-between'
import Tabs from '@cloudscape-design/components/tabs'
import { useState } from 'react'
import { Cards, Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'

type Kind = 'simple' | 'tabs' | 'hub'

const kinds = [
  ['simple', 'Simples'],
  ['tabs', 'Com abas'],
  ['hub', 'Como central'],
] as [Kind, string][]

const summary = (
  <Container header={<Header variant="h2">Resumo</Header>}>
    <KeyValuePairs
      columns={3}
      items={[
        { label: 'Estado', value: 'Ativa' },
        { label: 'Região', value: 'sul' },
        { label: 'Na espera', value: '42' },
      ]}
    />
  </Container>
)

const logs = ['Mensagem recebida', 'Mensagem entregue', 'Consumidor conectado', 'Mensagem recebida', 'Mensagem entregue']

function Page() {
  const [kind, setKind] = useState<Kind>('simple')

  return (
    <>
      <p>
        A página de detalhes mostra <b>um recurso</b> e o que dá para fazer com ele. Quanto mais tarefas e recursos
        ligados, mais estrutura.
      </p>

      <Section title="Experimente">
        <Segmented label="Formato" value={kind} options={kinds} onChange={setKind} />
        <div className="demo" onClickCapture={(e) => (e.target as Element).closest('a[href]') && e.preventDefault()}>
          <div className="cs-full">
            <SpaceBetween size="m">
              <BreadcrumbGroup
                ariaLabel="Trilha"
                items={[
                  { text: 'Mensageria', href: '#' },
                  { text: 'Filas', href: '#' },
                  { text: 'pedidos', href: '#' },
                ]}
              />
              <Header
                variant="h1"
                actions={
                  <SpaceBetween direction="horizontal" size="xs">
                    <Button>Editar</Button>
                    <Button>Excluir</Button>
                  </SpaceBetween>
                }
              >
                pedidos
              </Header>
              {summary}
              {kind === 'tabs' && (
                <Tabs
                  tabs={[
                    { id: 'config', label: 'Configuração', content: 'Retenção de 4 dias, cifragem ligada.' },
                    { id: 'monitor', label: 'Monitoramento', content: 'Gráficos de mensagens por minuto.' },
                    { id: 'tags', label: 'Etiquetas', content: 'equipe: vendas' },
                  ]}
                />
              )}
              {kind === 'hub' && (
                <Container
                  header={<Header variant="h2" actions={<Button>Exportar</Button>}>Registros recentes</Header>}
                  footer={<Link href="#">Ver todos os registros</Link>}
                >
                  {logs.map((l, i) => (
                    <div key={i}>{l}</div>
                  ))}
                </Container>
              )}
            </SpaceBetween>
          </div>
        </div>
      </Section>

      <Section title="Qual formato">
        <Table
          head={['', 'Simples', 'Com abas', 'Como central']}
          rows={[
            ['Tarefas', 'uma principal', 'várias no recurso', 'várias, no recurso e nos ligados'],
            ['Conteúdo', 'tudo à vista', 'por contexto', 'por contexto'],
            ['Serve de navegação', 'não', 'não', 'sim'],
          ]}
        />
      </Section>

      <Section title="Montagem">
        <Points
          items={[
            'O título é o nome do recurso, igual ao último item da trilha.',
            'Ações do recurso inteiro ficam no cabeçalho; as de um bloco, no cabeçalho dele.',
            'Nas abas, siga “uma aba, uma tarefa” e deixe o resumo sempre visível.',
            'Na central, mostre os cinco primeiros itens de cada lista e um link para ver todos.',
          ]}
        />
      </Section>

      <Section title="Painel do serviço">
        <p>Um painel resume o serviço para três usos:</p>
        <Cards
          items={[
            { title: 'Monitorar', text: 'Acompanhar a saúde e as tendências para evitar problemas.' },
            { title: 'Investigar', text: 'Filtrar e descer até a causa, decidir e agir.' },
            { title: 'Informar', text: 'Orientar quem chega e contar as novidades do serviço.' },
          ]}
        />
        <p>Ele pode ser fixo ou configurável, com itens que a pessoa mostra, move, redimensiona e remove.</p>
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://cloudscape.design/patterns/resource-management/details/' }

export default page
