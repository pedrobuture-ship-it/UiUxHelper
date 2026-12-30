import { ActionBar, type ActionBarProps, ActionButton, Cell, Column, Row, TableBody, TableHeader, TableView, Text } from '@react-spectrum/s2'
import { style } from '@react-spectrum/s2/style' with { type: 'macro' }
import Copy from '@react-spectrum/s2/icons/Copy'
import Delete from '@react-spectrum/s2/icons/Delete'
import { useState } from 'react'
import { indent, jsx, line, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, useStateImport } from '../kit'

const files = [
  ['1', 'Relatório anual', '2 MB'],
  ['2', 'Fotos do evento', '48 MB'],
  ['3', 'Contrato', '310 KB'],
]

function Files({ emphasized }: { emphasized: boolean }) {
  const [selected, setSelected] = useState<'all' | Set<string>>(new Set(['1']))
  return (
    <TableView
      aria-label="Arquivos"
      selectionMode="multiple"
      selectedKeys={selected}
      onSelectionChange={(keys) => setSelected(keys as 'all' | Set<string>)}
      styles={style({ width: 'full', height: 240 })}
      renderActionBar={(keys) => (
        <ActionBar isEmphasized={emphasized}>
          <ActionButton aria-label={keys === 'all' ? 'Copiar todos' : 'Copiar'}>
            <Copy />
            <Text>Copiar</Text>
          </ActionButton>
          <ActionButton>
            <Delete />
            <Text>Excluir</Text>
          </ActionButton>
        </ActionBar>
      )}
    >
      <TableHeader>
        <Column isRowHeader>Nome</Column>
        <Column>Tamanho</Column>
      </TableHeader>
      <TableBody>
        {files.map(([id, name, size]) => (
          <Row key={id} id={id}>
            <Cell>{name}</Cell>
            <Cell>{size}</Cell>
          </Row>
        ))}
      </TableBody>
    </TableView>
  )
}

const doc: ComponentDoc = {
  controls: [bool('isEmphasized', 'Com ênfase', false, { hint: 'Inverte as cores para a barra saltar aos olhos.' })],
  Preview: ({ values }) => (
    <div className="sp-wide">
      <Files emphasized={values.isEmphasized as boolean} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          ActionBar aparece sobre a coleção quando há <b>itens selecionados</b> e reúne as ações que valem para eles. TableView, ListView, CardView e TreeView a recebem em renderActionBar.
        </>
      }
      sections={[
        {
          title: 'Onde pôr as ações',
          good: { caption: 'Na barra, que aparece com a seleção.', node: <Files emphasized={false} /> },
          bad: {
            caption: 'Ações soltas acima da lista, sem dizer a que itens se aplicam.',
            node: (
              <div className="row">
                <ActionButton>Copiar</ActionButton>
                <ActionButton>Excluir</ActionButton>
              </div>
            ),
          },
        },
      ]}
      tips={[
        'A barra fica no rodapé da coleção até a seleção acabar; não deve ser arrastável.',
        'Deixe espaço para rolar até os itens que ela cobre.',
        'Em telas estreitas, use só ícones e mova o que sobra para um ActionMenu.',
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['ActionBar', 'ActionButton', 'Cell', 'Column', 'Row', 'TableBody', 'TableHeader', 'TableView', 'Text'],
      icons: ['Copy', 'Delete'],
      extraImports: [useStateImport, "import type { Selection } from '@react-spectrum/s2'"],
      setup: [line("const [selected, setSelected] = useState<Selection>(new Set(['1']))")],
      body: jsx(
        'TableView',
        [
          line('aria-label="Arquivos"'),
          line('selectionMode="multiple"'),
          line('selectedKeys={selected}'),
          line('onSelectionChange={setSelected}'),
          line("styles={style({ width: 'full', height: 240 })}"),
          line('renderActionBar={() => ('),
          line(v.isEmphasized ? '  <ActionBar isEmphasized>' : '  <ActionBar>', 'isEmphasized'),
          ...indent([...jsx('ActionButton', [], [line('<Copy />'), line('<Text>Copiar</Text>')]), ...jsx('ActionButton', [], [line('<Delete />'), line('<Text>Excluir</Text>')])], 4),
          line('  </ActionBar>'),
          line(')}'),
        ],
        [
          ...jsx('TableHeader', [], [line('<Column isRowHeader>Nome</Column>'), line('<Column>Tamanho</Column>')]),
          ...jsx('TableBody', [], files.map(([id, name, size]) => line(`<Row id="${id}"><Cell>${name}</Cell><Cell>${size}</Cell></Row>`))),
        ],
      ),
    }),
  props: propTable<ActionBarProps>()([
    { name: 'isEmphasized', type: 'boolean', default: 'false', description: 'Cores invertidas.' },
    { name: 'selectedItemCount', type: "number | 'all'", default: '—', description: 'Itens selecionados; com 0 a barra some. As coleções preenchem sozinhas.' },
    { name: 'onClearSelection', type: '() => void', default: '—', description: 'Ação do botão que limpa a seleção.' },
    { name: 'scrollRef', type: 'RefObject<HTMLElement>', default: '—', description: 'Área rolável sobre a qual a barra aparece.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'ActionButtons da barra.' },
  ]),
}

export default doc
