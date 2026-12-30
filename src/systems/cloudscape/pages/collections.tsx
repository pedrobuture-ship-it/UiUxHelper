import Cards from '@cloudscape-design/components/cards'
import Header from '@cloudscape-design/components/header'
import KeyValuePairs from '@cloudscape-design/components/key-value-pairs'
import Table from '@cloudscape-design/components/table'
import { useState } from 'react'
import { Points, Section, Segmented, Table as Rows } from '../../page'
import type { PageDoc } from '../../types'
import { instances, type Instance } from '../data'
import { Wireframe } from '../shell'

type View = 'table' | 'cards' | 'split'

const views = [
  ['table', 'Tabela'],
  ['cards', 'Cartões'],
  ['split', 'Tela dividida'],
] as [View, string][]

const few = instances.slice(0, 3)

function Page() {
  const [view, setView] = useState<View>('table')

  return (
    <>
      <p>
        <b>Tabela</b> para comparar muitos recursos com os mesmos dados; <b>cartões</b> para poucos itens, com dados
        variados ou visuais; <b>tela dividida</b> para espiar detalhes sem sair da lista.
      </p>

      <Section title="Experimente">
        <Segmented label="Visão" value={view} options={views} onChange={setView} />
        <div className="demo">
          <div className="cs-full">
            {view === 'table' && (
              <Table
                items={instances.slice(0, 6)}
                header={<Header variant="h2" counter={`(${instances.length})`}>Instâncias</Header>}
                columnDefinitions={[
                  { id: 'name', header: 'Nome', cell: (i: Instance) => i.name },
                  { id: 'state', header: 'Estado', cell: (i: Instance) => i.state },
                  { id: 'region', header: 'Região', cell: (i: Instance) => i.region },
                ]}
              />
            )}
            {view === 'cards' && (
              <Cards
                items={few}
                header={<Header variant="h2" counter="(3)">Instâncias</Header>}
                cardDefinition={{
                  header: (i: Instance) => i.name,
                  sections: [
                    {
                      id: 'data',
                      content: (i: Instance) => (
                        <KeyValuePairs
                          items={[
                            { label: 'Estado', value: i.state },
                            { label: 'Região', value: i.region },
                          ]}
                        />
                      ),
                    },
                  ],
                }}
              />
            )}
            {view === 'split' && <Wireframe side="Lista de instâncias" main="Painel dividido: dados da instância escolhida" />}
          </div>
        </div>
      </Section>

      <Section title="Tabela ou cartões">
        <Rows
          head={['', 'Tabela', 'Cartões']}
          rows={[
            ['Quantos recursos, quase sempre', '9 ou mais', '5 ou menos'],
            ['Dados', 'os mesmos para todos', 'podem variar entre itens'],
            ['Formato', 'texto, número, status, minigráfico', 'gráficos, vídeos, visuais'],
          ]}
        />
      </Section>

      <Section title="Hierarquia e grupos">
        <Points
          items={[
            'Pais e filhos: tabela com linhas expansíveis. O filtro mostra os pais de uma linha que combina.',
            'Recursos agrupados por característica: os grupos não são recursos e têm contadores.',
            'Hierarquia muito funda pede uma página de detalhes ou mais de uma tabela.',
          ]}
        />
      </Section>

      <Section title="Estados">
        <Points
          items={[
            'Vazio e sem resultado têm mensagens diferentes.',
            'Falha numa ação vai para a Flashbar; falha ao buscar os dados, para um alerta no lugar do vazio.',
            'Deixe a pessoa escolher quantos itens ver por página.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://cloudscape.design/patterns/resource-management/view/' }

export default page
