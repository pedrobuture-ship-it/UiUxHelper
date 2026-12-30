import { Button } from '@astryxdesign/core/Button'
import { EmptyState } from '@astryxdesign/core/EmptyState'
import { useState } from 'react'
import { Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'

const cases = {
  'primeira vez': { title: 'Nenhum projeto ainda', description: 'Crie o primeiro para começar a acompanhar tarefas.', action: 'Criar projeto' },
  busca: { title: 'Nada encontrado para “relatorio”', description: 'Confira a grafia ou limpe os filtros.', action: 'Limpar filtros' },
  concluído: { title: 'Caixa de entrada em dia', description: 'Novas mensagens aparecem aqui.', action: '' },
} as const
type Case = keyof typeof cases

function Page() {
  const [kind, setKind] = useState<Case>('primeira vez')
  const { title, description, action } = cases[kind]

  return (
    <>
      <p>
        Uma área sem dados precisa dizer o que aconteceu e qual é o próximo passo. O componente EmptyState junta imagem ou
        ícone, título, descrição e ações.
      </p>

      <Section title="Três situações">
        <Segmented label="Situação" value={kind} options={Object.keys(cases) as Case[]} onChange={setKind} />
        <EmptyState title={title} description={description} actions={action ? <Button label={action} variant="primary" /> : undefined} />
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'Título específico: diga o que está vazio, não apenas “sem dados”.',
            'Ofereça a ação que tira a pessoa dali.',
            'Em cartões e barras laterais, use a versão compacta.',
          ]}
        />
        <Table
          head={['Não é tela vazia', 'Use']}
          rows={[
            ['Erro que pede ação imediata', 'Banner'],
            ['Conteúdo ainda carregando', 'Skeleton ou Spinner'],
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://astryx.atmeta.com/components/EmptyState' }

export default page
