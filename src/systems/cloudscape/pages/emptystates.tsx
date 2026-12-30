import Box from '@cloudscape-design/components/box'
import Button from '@cloudscape-design/components/button'
import Header from '@cloudscape-design/components/header'
import SpaceBetween from '@cloudscape-design/components/space-between'
import Table from '@cloudscape-design/components/table'
import { useState } from 'react'
import { Points, Section, Segmented } from '../../page'
import type { PageDoc } from '../../types'

type Case = 'empty' | 'nomatch' | 'value'

const cases = [
  ['empty', 'Nada criado'],
  ['nomatch', 'Filtro sem resultado'],
  ['value', 'Valor ausente'],
] as [Case, string][]

const rows = [
  { name: 'pedidos', tag: 'vendas' },
  { name: 'faturas', tag: '' },
]

function Page() {
  const [kind, setKind] = useState<Case>('empty')

  return (
    <>
      <p>
        Uma coleção vazia precisa dizer <b>por que</b> está vazia e <b>o que fazer</b>. Sem dados e sem resultado são
        casos diferentes.
      </p>

      <Section title="Compare">
        <Segmented label="Caso" value={kind} options={cases} onChange={setKind} />
        <div className="demo">
          <div className="cs-full">
            <Table
              items={kind === 'value' ? rows : []}
              columnDefinitions={[
                { id: 'name', header: 'Fila', cell: (r) => r.name },
                { id: 'tag', header: 'Equipe', cell: (r) => r.tag || '-' },
              ]}
              header={<Header variant="h2" counter={kind === 'value' ? '(2)' : '(0)'}>Filas</Header>}
              empty={
                <Box textAlign="center">
                  <SpaceBetween size="xs">
                    <b>{kind === 'nomatch' ? 'Nenhum resultado' : 'Nenhuma fila'}</b>
                    <span>{kind === 'nomatch' ? 'Nada combina com o filtro.' : 'Você ainda não criou filas.'}</span>
                    <Button onClick={() => setKind('value')}>{kind === 'nomatch' ? 'Limpar filtro' : 'Criar fila'}</Button>
                  </SpaceBetween>
                </Box>
              }
            />
          </div>
        </div>
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'Título curto, sem ponto: “Nenhuma” e o recurso, ou “Nenhum resultado”.',
            'A descrição é opcional, nunca vem sem título e não repete o botão.',
            'Sempre ofereça um próximo passo; se não houver botão, um link.',
            '“Limpar filtro” é um botão secundário.',
            'Valor não informado aparece como hífen. Zero é um valor, não um vazio.',
            'Mostre sempre o contador de recursos.',
            'Erro não é tela vazia: use Flashbar ou indicador de status.',
            'Não use no painel de ajuda.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://cloudscape.design/patterns/general/empty-states/' }

export default page
