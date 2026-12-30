import { Button, EmptyState, EmptyStateActions, EmptyStateBody, EmptyStateFooter, EmptyStateStatus, EmptyStateVariant } from '@patternfly/react-core'
import {
  RhUiAddCircleIcon, RhUiCheckCircleFillIcon, RhUiErrorFillIcon, RhUiLockIcon, RhUiRocketIcon, RhUiSearchIcon, RhUiSettingsIcon,
} from '@patternfly/react-icons'
import { useState, type ComponentType } from 'react'
import { Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'

interface Case {
  variant: EmptyStateVariant
  icon: ComponentType
  status?: EmptyStateStatus
  title: string
  body: string
  action: string
}

const cases: Record<string, Case> = {
  'começo': { variant: EmptyStateVariant.xl, icon: RhUiRocketIcon, title: 'Boas-vindas ao painel', body: 'Acompanhe a saúde de todos os seus projetos num só lugar.', action: 'Começar' },
  'sem resultados': { variant: EmptyStateVariant.sm, icon: RhUiSearchIcon, title: 'Nenhum resultado', body: 'Ajuste os filtros e tente de novo.', action: 'Limpar filtros' },
  'configurar': { variant: EmptyStateVariant.lg, icon: RhUiSettingsIcon, title: 'Configure o seu sistema', body: 'Inicie a configuração e siga as instruções na tela.', action: 'Iniciar configuração' },
  'sem acesso': { variant: EmptyStateVariant.lg, icon: RhUiLockIcon, title: 'É preciso permissão de acesso', body: 'Para ver esta página, peça ao administrador que ajuste suas permissões.', action: 'Voltar ao painel' },
  'falha': { variant: EmptyStateVariant.lg, icon: RhUiErrorFillIcon, status: EmptyStateStatus.danger, title: 'Sem conexão', body: 'Confira a sua rede e recarregue a página.', action: 'Recarregar' },
  'sucesso': { variant: EmptyStateVariant.full, icon: RhUiCheckCircleFillIcon, status: EmptyStateStatus.success, title: 'Tudo pronto', body: 'Enviamos a confirmação por e-mail. Que tal explorar outras atividades?', action: 'Explorar' },
  'criar': { variant: EmptyStateVariant.lg, icon: RhUiAddCircleIcon, title: 'Ainda não há contas de serviço', body: 'Para começar, crie uma conta de serviço.', action: 'Criar conta de serviço' },
}

function Page() {
  const [key, setKey] = useState('sem resultados')
  const c = cases[key]

  return (
    <>
      <p>
        Um <b>estado vazio</b> ocupa o lugar do conteúdo que não há: diz o que falta e qual é o próximo passo.
      </p>

      <Section title="Os casos">
        <Segmented label="Caso" value={key} options={Object.keys(cases)} onChange={setKey} />
        <EmptyState titleText={c.title} headingLevel="h4" icon={c.icon} status={c.status} variant={c.variant}>
          <EmptyStateBody>{c.body}</EmptyStateBody>
          <EmptyStateFooter>
            <EmptyStateActions>
              <Button variant={key === 'sem resultados' ? 'link' : 'primary'}>{c.action}</Button>
            </EmptyStateActions>
          </EmptyStateFooter>
        </EmptyState>
      </Section>

      <Section title="Tamanhos">
        <Table
          head={['Tamanho', 'Onde']}
          rows={[
            ['Extra pequeno (xs)', 'Dentro de cartões ou com pouco espaço.'],
            ['Pequeno (sm)', 'Tabelas, assistentes e diálogos.'],
            ['Grande (lg)', 'Página inteira.'],
            ['Extra grande (xl)', 'Casos especiais: boas-vindas ou sucesso em página inteira.'],
          ]}
        />
      </Section>

      <Section title="Escrita">
        <Points
          items={[
            'Diga o que fazer, não o que deixou de ser feito: “Configure”, não “Você não configurou”.',
            'Em criação, “ainda não há”, não “não foi encontrado”, que soa como erro.',
            'Sem culpa, sem “por favor”, sem exclamação nas boas-vindas.',
            'Ponto final nas frases do corpo; nada no título e nos botões.',
          ]}
        />
      </Section>

      <Section title="Montagem">
        <Points
          items={[
            'Em página inteira, não mostre barra de ferramentas ou filtros: não há o que filtrar.',
            'Uma ação principal; a secundária vem abaixo.',
            'O ícone segue o caso e é cinza, salvo quando indica status.',
            'Dentro de tabela, cartão ou assistente, centralize nos dois eixos.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.patternfly.org/components/empty-state' }

export default page
