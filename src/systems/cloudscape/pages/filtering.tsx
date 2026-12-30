import { useCollection } from '@cloudscape-design/collection-hooks'
import PropertyFilter, { type PropertyFilterProps } from '@cloudscape-design/components/property-filter'
import Select from '@cloudscape-design/components/select'
import SpaceBetween from '@cloudscape-design/components/space-between'
import Table from '@cloudscape-design/components/table'
import TextFilter from '@cloudscape-design/components/text-filter'
import { useState } from 'react'
import { Points, Section, Segmented, Table as Rows } from '../../page'
import type { PageDoc } from '../../types'
import { instances, type Instance } from '../data'

type Kind = 'text' | 'select' | 'property'

const kinds = [
  ['text', 'Texto'],
  ['select', 'Seleção'],
  ['property', 'Por propriedade'],
] as [Kind, string][]

const columns = [
  { id: 'name', header: 'Nome', cell: (i: Instance) => i.name },
  { id: 'state', header: 'Estado', cell: (i: Instance) => i.state },
  { id: 'region', header: 'Região', cell: (i: Instance) => i.region },
]

const operators = ['=', '!=']
const properties: PropertyFilterProps.FilteringProperty[] = [
  { key: 'state', propertyLabel: 'Estado', groupValuesLabel: 'Valores de estado', operators },
  { key: 'region', propertyLabel: 'Região', groupValuesLabel: 'Valores de região', operators },
]

const all = { label: 'Todos os estados', value: '' }
const states = [all, ...[...new Set(instances.map((i) => i.state))].map((s) => ({ label: s, value: s }))]

function Demo({ kind }: { kind: Kind }) {
  const [text, setText] = useState('')
  const [state, setState] = useState(all)
  const byProperty = useCollection(instances, { propertyFiltering: { filteringProperties: properties, empty: 'Nenhuma instância.', noMatch: 'Nenhum resultado.' } })

  const items =
    kind === 'property'
      ? byProperty.items
      : instances.filter((i) => (kind === 'text' ? i.name.toLowerCase().includes(text.trim().toLowerCase()) : !state.value || i.state === state.value))

  return (
    <SpaceBetween size="s">
      {kind === 'text' && <TextFilter filteringText={text} onChange={({ detail }) => setText(detail.filteringText)} filteringPlaceholder="Buscar pelo nome" filteringAriaLabel="Buscar instâncias" />}
      {kind === 'select' && (
        <div className="cs-field">
          <Select ariaLabel="Estado" selectedOption={state} options={states} onChange={({ detail }) => setState(detail.selectedOption as typeof all)} expandToViewport />
        </div>
      )}
      {kind === 'property' && <PropertyFilter {...byProperty.propertyFilterProps} filteringPlaceholder="Filtrar por estado ou região" filteringAriaLabel="Filtrar instâncias" expandToViewport />}
      <Table variant="embedded" items={[...items]} columnDefinitions={columns} empty="Nenhum resultado." />
    </SpaceBetween>
  )
}

function Page() {
  const [kind, setKind] = useState<Kind>('text')

  return (
    <>
      <p>
        O filtro cresce com a <b>complexidade do recurso</b>. Ele deve agir sobre a coleção inteira, não só sobre o que
        está visível.
      </p>

      <Section title="Experimente">
        <Segmented label="Filtro" value={kind} options={kinds} onChange={setKind} />
        <div className="demo">
          <div className="cs-full">
            <Demo key={kind} kind={kind} />
          </div>
        </div>
      </Section>

      <Section title="Qual usar">
        <Rows
          head={['', 'Texto', 'Seleção', 'Por propriedade']}
          rows={[
            ['Recurso', 'simples', 'simples', 'muitas propriedades'],
            ['Objetivo', 'achar um texto exato', 'um valor definido', 'combinar vários valores'],
            ['Valores', '—', 'um por propriedade', 'vários por propriedade'],
            ['Operadores', '—', 'E', 'E, OU, negações'],
          ]}
        />
      </Section>

      <Section title="Guardar o filtro">
        <Points
          items={[
            'Pôr o filtro no endereço permite voltar e compartilhar a mesma visão.',
            'Só faça isso quando estiver claro a qual coleção ele pertence.',
            'Nunca ponha dados sensíveis no endereço e valide tudo o que vier dele.',
            'Conjuntos salvos poupam repetir a configuração; confirme num modal antes de excluir ou sobrescrever um.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://cloudscape.design/patterns/general/filter-patterns/' }

export default page
