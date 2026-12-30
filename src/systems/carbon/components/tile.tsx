import { ClickableTile, ExpandableTile, RadioTile, SelectableTile, Tile, TileAboveTheFoldContent, TileBelowTheFoldContent, TileGroup, type TileProps } from '@carbon/react'
import { jsx, line, propTable } from '../../code'
import { choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

function Demo({ values }: { values: Values }) {
  const kind = String(values.kind)
  if (kind === 'clickable') return <ClickableTile href="#/carbon/tile">Ver o relatório de vendas</ClickableTile>
  if (kind === 'selectable')
    return (
      <div className="row">
        <SelectableTile id="t-a">Backup diário</SelectableTile>
        <SelectableTile id="t-b">Monitoramento</SelectableTile>
      </div>
    )
  if (kind === 'radio')
    return (
      <TileGroup legend="Plano" name="tile-plano" defaultSelected="pro">
        <RadioTile id="t-free" value="free">Grátis</RadioTile>
        <RadioTile id="t-pro" value="pro">Pro</RadioTile>
      </TileGroup>
    )
  if (kind === 'expandable')
    return (
      <ExpandableTile tileCollapsedIconText="Ver mais" tileExpandedIconText="Ver menos" style={{ width: 300 }}>
        <TileAboveTheFoldContent>
          <div style={{ minHeight: 60 }}>Plano Pro</div>
        </TileAboveTheFoldContent>
        <TileBelowTheFoldContent>
          <div style={{ minHeight: 60 }}>10 usuários, suporte por e-mail e 100 GB.</div>
        </TileBelowTheFoldContent>
      </ExpandableTile>
    )
  return <Tile>Receita do mês: R$ 12.480</Tile>
}

const names: Record<string, string> = { base: 'Tile', clickable: 'ClickableTile', selectable: 'SelectableTile', radio: 'RadioTile', expandable: 'ExpandableTile' }

const doc: ComponentDoc = {
  controls: [
    choice('kind', 'Variante', 'base', [
      ['base', 'Simples', 'Só agrupa conteúdo.'],
      ['clickable', 'Clicável', 'O cartão inteiro é um link.'],
      ['selectable', 'Selecionável', 'Várias escolhas.'],
      ['radio', 'Radio', 'Uma escolha.'],
      ['expandable', 'Expansível', 'Mostra mais sob demanda.'],
    ], { prop: false }),
  ],
  Preview: ({ values }) => <Demo key={String(values.kind)} values={values} />,
  Usage: () => <Usage intro="O cartão do Carbon: uma superfície reta, sem sombra, que se separa do fundo pela cor da camada." tips={['Não coloque botões dentro de um cartão que já é clicável.', 'Cartões lado a lado seguem a grade e têm a mesma altura.']} />,
  code: (v) => {
    const name = names[String(v.kind)]
    const inner: Record<string, ReturnType<typeof jsx>> = {
      base: jsx('Tile', [], [line('Receita do mês')]),
      clickable: jsx('ClickableTile', [{ text: 'href="/relatorio"' }], [line('Ver o relatório')]),
      selectable: jsx('SelectableTile', [{ text: 'id="backup"' }], [line('Backup diário')]),
      radio: jsx('TileGroup', [{ text: 'legend="Plano"' }, { text: 'name="plano"' }], [line('<RadioTile id="pro" value="pro">Pro</RadioTile>')]),
      expandable: jsx('ExpandableTile', [], [line('<TileAboveTheFoldContent>Plano Pro</TileAboveTheFoldContent>'), line('<TileBelowTheFoldContent>Detalhes</TileBelowTheFoldContent>')]),
    }
    const imports = v.kind === 'radio' ? ['TileGroup', 'RadioTile'] : v.kind === 'expandable' ? [name, 'TileAboveTheFoldContent', 'TileBelowTheFoldContent'] : [name]
    return example({ imports, body: inner[String(v.kind)].map((l, i) => (i === 0 ? { ...l, key: 'kind' } : l)) })
  },
  props: propTable<TileProps>()([
    { name: 'children', type: 'ReactNode', default: '—', description: 'Conteúdo.' },
    { name: 'className', type: 'string', default: '—', description: 'Classe CSS.' },
    { name: 'decorator', type: 'ReactNode', default: '—', description: 'Selo no canto, como o AILabel.' },
    { name: 'light', type: 'boolean', default: 'false', description: 'Obsoleto; use Layer.' },
  ]),
}
export default doc
