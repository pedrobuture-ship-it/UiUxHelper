import { Label, LabelGroup, SearchInput, ToggleGroup, ToggleGroupItem } from '@patternfly/react-core'
import { useState } from 'react'
import { Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

const servers = [['web-01', 'Ativo'], ['web-02', 'Parado'], ['dados-01', 'Ativo'], ['dados-02', 'Com erro'], ['fila-01', 'Parado']] as const
const states = ['Ativo', 'Parado', 'Com erro'] as const

function Page() {
  const [text, setText] = useState('')
  const [chosen, setChosen] = useState<string[]>([])
  const shown = servers.filter(([name, state]) => name.includes(text.toLowerCase()) && (!chosen.length || chosen.includes(state)))
  const toggle = (state: string) => setChosen(chosen.includes(state) ? chosen.filter((s) => s !== state) : [...chosen, state])

  return (
    <>
      <p>
        <b>Filtros</b> reduzem uma tabela, lista ou visão em cartões. Podem usar um atributo ou vários, numa barra de
        ferramentas ou soltos.
      </p>

      <Section title="Experimentar">
        <SearchInput aria-label="Filtrar por nome" placeholder="Filtrar por nome" value={text} onChange={(_, v) => setText(v)} onClear={() => setText('')} />
        <ToggleGroup aria-label="Filtrar por estado">
          {states.map((s) => (
            <ToggleGroupItem key={s} text={s} buttonId={`pf-filtro-${s}`} isSelected={chosen.includes(s)} onChange={() => toggle(s)} />
          ))}
        </ToggleGroup>
        {chosen.length > 0 && (
          <LabelGroup categoryName="Estado" isClosable onClick={() => setChosen([])} closeBtnAriaLabel="Limpar estado">
            {chosen.map((s) => (
              <Label key={s} variant="outline" onClose={() => toggle(s)} closeBtnAriaLabel={`Remover ${s}`}>
                {s}
              </Label>
            ))}
          </LabelGroup>
        )}
        <ul>
          {shown.map(([name, state]) => (
            <li key={name}>
              {name}: {state}
            </li>
          ))}
        </ul>
        <p role="status">{shown.length ? `${shown.length} de ${servers.length} servidores` : 'Nenhum resultado. Ajuste os filtros.'}</p>
      </Section>

      <Section title="Como se combinam">
        <Points
          items={[
            'Entre atributos diferentes, “E”: estado e nome.',
            'Dentro do mesmo atributo, “OU”: parado ou com erro.',
            'Sem outra ordenação, mostre antes o que atende a mais filtros.',
          ]}
        />
      </Section>

      <Section title="Tipos">
        <Table
          head={['Tipo', 'Quando']}
          rows={[
            ['Texto', 'Valores livres. O texto de apoio diz o que filtra.'],
            ['Seleção única', 'Valores fixos, um por vez; se for o único filtro, inclua “Todas as opções”.'],
            ['Caixas de seleção', 'Vários valores; um contador mostra quantos.'],
            ['Atributo e valor', 'Escolhe o atributo, depois o valor.'],
            ['Grupo de filtros', 'Vários filtros lado a lado.'],
            ['Toggle group', 'Poucas opções sempre à vista, sem rótulos.'],
            ['Facetado', 'Muitos atributos juntos, num painel.'],
          ]}
        />
      </Section>

      <Section title="Rótulos e autocompletar">
        <Points
          items={[
            'Use rótulos quando o controle não mostra o que foi aplicado ou há vários valores.',
            'Num filtro de texto sozinho, o rótulo repete o campo: dispense.',
            'Autocompletar ajuda em listas grandes e evita resultados vazios.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.patternfly.org/patterns/filters' }

export default page
