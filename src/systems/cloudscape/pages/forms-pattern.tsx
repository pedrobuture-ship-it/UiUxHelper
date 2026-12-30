import Alert from '@cloudscape-design/components/alert'
import Toggle from '@cloudscape-design/components/toggle'
import { useState } from 'react'
import { Cards, Points, Range, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  const [fields, setFields] = useState(8)
  const [groups, setGroups] = useState(2)
  const [fixed, setFixed] = useState(false)

  const multi = fields > 15 || groups > 5 || fixed
  const answer = multi ? 'Criação em várias páginas' : fields <= 1 ? 'Modal' : 'Criação em uma página'

  return (
    <>
      <p>
        O tamanho e a complexidade decidem o formato. Para <b>criar</b>, há modal, página única ou várias páginas; para{' '}
        <b>editar</b>, uma página ou a edição na própria linha.
      </p>

      <Section title="Qual formato?">
        <Range label="Campos principais" value={fields} min={1} max={24} onChange={setFields} />
        <Range label="Grupos de configuração" value={groups} min={1} max={8} onChange={setGroups} />
        <Toggle checked={fixed} onChange={({ detail }) => setFixed(detail.checked)}>
          Há valores que não mudam depois de criar
        </Toggle>
        <div className="demo">
          <div className="cs-full" aria-live="polite">
            <Alert type="info" header={answer}>
              Sugestão a partir dos critérios da tabela. Conceitos que pedem exploração própria também pesam.
            </Alert>
          </div>
        </div>
        <Table
          head={['Critério', 'Modal', 'Uma página', 'Várias páginas']}
          rows={[
            ['Tamanho', '1 campo', '2 a 15 campos ou até 5 grupos', 'mais de 16 campos ou de 5 grupos'],
            ['Depois de criar', 'dá para mudar', 'dá para mudar', 'não dá para mudar'],
            ['Onde mostrar erros', 'na página de origem', 'na própria página', 'em cada passo e no resumo'],
            ['Frequência', '—', 'frequente', 'rara'],
          ]}
        />
      </Section>

      <Section title="Uma página">
        <Points
          items={[
            'O título começa com verbo: “Criar fila”. A trilha termina igual.',
            'No bloco principal, só o obrigatório sem bom padrão e o que quase todo mundo quer ver.',
            'Com bons padrões, criar pode exigir um único botão.',
            'A ordem dos campos serve de ordem das colunas na tabela.',
          ]}
        />
      </Section>

      <Section title="Várias páginas">
        <Points
          items={[
            'Use o Wizard, com os passos na lateral.',
            'A revisão repete os títulos dos passos, sem o verbo, e tem um botão de editar para cada um.',
            'Com três ou mais pares na revisão, use duas colunas.',
          ]}
        />
      </Section>

      <Section title="Padrões e sub-recursos">
        <p>Diga o que acontece quando um campo fica em branco: mostre o valor ou explique o comportamento.</p>
        <Cards
          items={[
            { title: 'Embutido', text: 'Campos na própria página, quando há pouco a configurar.' },
            { title: 'Painel dividido', text: 'Configuração mais longa, com validação própria, sem sair do fluxo.' },
            { title: 'Nova aba', text: 'Último recurso, quando não cabe nos outros dois.' },
          ]}
        />
      </Section>

      <Section title="Editar">
        <Table
          head={['', 'Página de edição', 'Na linha']}
          rows={[
            ['O que muda', 'várias propriedades de um recurso', 'uma propriedade em vários recursos'],
            ['Dependência', 'campos ligados entre si', 'campos independentes'],
            ['Onde', 'numa página própria, na ordem da criação', 'na tabela, sem sair dela'],
          ]}
        />
      </Section>

      <Section title="Mudanças não salvas">
        <Points
          items={[
            'Ao sair com mudanças pendentes, confirme num modal com um alerta de atenção.',
            'Sem mudanças, saia direto: atrito à toa cansa.',
            'Para fechar a aba ou recarregar, só o aviso do próprio navegador funciona.',
            'Não ofereça “não perguntar de novo”: não haveria como reverter.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://cloudscape.design/patterns/resource-management/create/' }

export default page
