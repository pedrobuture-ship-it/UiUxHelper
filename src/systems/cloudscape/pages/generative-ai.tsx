import Avatar from '@cloudscape-design/chat-components/avatar'
import LoadingBar from '@cloudscape-design/chat-components/loading-bar'
import SupportPromptGroup from '@cloudscape-design/chat-components/support-prompt-group'
import Box from '@cloudscape-design/components/box'
import Icon from '@cloudscape-design/components/icon'
import PromptInput from '@cloudscape-design/components/prompt-input'
import SpaceBetween from '@cloudscape-design/components/space-between'
import { useState } from 'react'
import { Cards, Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'

type Stage = 'processing' | 'generating' | 'done'

const stages = [
  ['processing', 'Processando'],
  ['generating', 'Gerando'],
  ['done', 'Pronto'],
] as [Stage, string][]

const prompts = [
  { id: 'errors', text: 'Por que a fila pedidos tem erros?' },
  { id: 'cost', text: 'Resumir o custo do mês' },
]

function Page() {
  const [stage, setStage] = useState<Stage>('processing')
  const [value, setValue] = useState('')

  return (
    <>
      <p>
        <b>IA generativa</b> cria conteúdo em resposta a um pedido; <b>IA agêntica</b> vai além, planeja e executa
        ações em nome de alguém. Nos dois casos, a interface precisa deixar claro o que é da máquina e manter a pessoa
        no controle.
      </p>

      <Section title="Enquanto responde">
        <Segmented label="Etapa" value={stage} options={stages} onChange={setStage} />
        <div className="demo">
          <div className="cs-wide" aria-live="polite">
            <SpaceBetween size="xs">
              <Avatar color="gen-ai" iconName="gen-ai" ariaLabel="Assistente" loading={stage !== 'done'} />
              {stage === 'processing' && (
                <>
                  <Box color="text-body-secondary">Processando a pergunta</Box>
                  <LoadingBar variant="gen-ai" />
                </>
              )}
              {stage !== 'processing' && (
                <>
                  <Box color="text-body-secondary">
                    <Icon name="gen-ai" size="small" /> Gerado por IA
                  </Box>
                  <span>
                    A fila parou de ser consumida às 14h
                    {stage === 'done' ? ', quando o serviço leitor foi reiniciado.' : ''}
                  </span>
                  {stage === 'generating' && <LoadingBar variant="gen-ai" />}
                </>
              )}
            </SpaceBetween>
          </div>
        </div>
      </Section>

      <Section title="Sugestões de pedido">
        <p>Uma sugestão editável preenche o campo para ajustar antes de enviar; a não editável já envia.</p>
        <div className="demo">
          <div className="cs-wide">
            <SpaceBetween size="s">
              <SupportPromptGroup ariaLabel="Sugestões" items={prompts} onItemClick={({ detail }) => setValue(prompts.find((p) => p.id === detail.id)!.text)} />
              <PromptInput
                value={value}
                onChange={({ detail }) => setValue(detail.value)}
                onAction={() => setValue('')}
                actionButtonIconName="send"
                actionButtonAriaLabel="Enviar"
                ariaLabel="Pergunta"
                placeholder="Pergunte sobre suas filas"
              />
            </SpaceBetween>
          </div>
        </div>
      </Section>

      <Section title="Confiança na resposta">
        <p>Vale quando a resposta é um diagnóstico ou uma recomendação em que alguém pode agir. Baseie o nível nas evidências, não no tom.</p>
        <Table
          head={['Nível', 'Quando']}
          rows={[
            ['nenhum sinal', 'as evidências confirmam a resposta'],
            ['médio', 'as evidências apoiam, mas não foi possível confirmar'],
            ['baixo', 'evidências fracas ou em conflito'],
            ['desconhecido', 'falta informação para julgar'],
          ]}
        />
      </Section>

      <Section title="Ações com autorização">
        <Cards
          items={[
            { title: 'Rotina', text: 'Escolher o alcance: só desta vez, nesta conversa ou em todas.' },
            { title: 'Ação de peso', text: 'Aprovar ou recusar de forma explícita.' },
            { title: 'Sem volta', text: 'Aprovação e ainda uma confirmação.' },
          ]}
        />
        <p>Antes, diga se dá para desfazer. Depois, deixe registrado na conversa o que foi decidido.</p>
      </Section>

      <Section title="Princípios">
        <Points
          items={[
            'Use IA onde ela ajuda de verdade, com qualidade e segurança conferidas.',
            'Proteja os dados e não use os de clientes sem consentimento.',
            'Deixe a pessoa guiar, ajustar e passar por cima.',
            'Marque o que foi gerado por IA e diga os limites. O brilho fica reservado à IA.',
            'Colete retorno junto da resposta, com polegar para cima e para baixo.',
            'Na falha, explique em linguagem simples, no lugar do pedido, e só ofereça tentar de novo se puder dar certo.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://cloudscape.design/ai/about/' }

export default page
