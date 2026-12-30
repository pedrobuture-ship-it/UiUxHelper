import { useState } from 'react'
import { Button } from '@astryxdesign/core/Button'
import { CommandPalette, type CommandPaletteProps } from '@astryxdesign/core/CommandPalette'
import { createStaticSource } from '@astryxdesign/core/Typeahead'
import { jsx, line, num, propTable, str } from '../../code'
import { choice, range, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, useStateImport } from '../kit'

const source = createStaticSource([
  { id: 'novo', label: 'Novo pedido', auxiliaryData: { group: 'Ações' } },
  { id: 'exportar', label: 'Exportar relatório', auxiliaryData: { group: 'Ações' } },
  { id: 'clientes', label: 'Ir para Clientes', auxiliaryData: { group: 'Navegar' } },
  { id: 'ajustes', label: 'Ir para Ajustes', auxiliaryData: { group: 'Navegar' } },
])

function Demo({ values }: { values: Values }) {
  const [isOpen, setOpen] = useState(false)
  const inline = values.show === 'inline'
  return (
    <>
      {!inline && <Button label="Abrir comandos" onClick={() => setOpen(true)} />}
      <CommandPalette
        isInline={inline}
        isOpen={inline || isOpen}
        onOpenChange={setOpen}
        searchSource={source}
        label="Comandos"
        emptySearchText={String(values.emptySearchText)}
        width={inline ? '100%' : Number(values.width)}
        maxHeight={Number(values.maxHeight)}
      />
    </>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('show', 'Mostrar', 'inline', [['inline', 'No quadro', 'isInline: só a aparência.'], ['modal', 'Ao clicar', 'Modal de verdade, com busca.']], { prop: 'isInline' }),
    txt('emptySearchText', 'Sem resultado', 'Nada encontrado'),
    range('width', 'Largura', 520, [320, 640, 20]),
    range('maxHeight', 'Altura máxima', 360, [200, 480, 20]),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>CommandPalette é um <b>lançador por teclado</b>: procurar comandos, páginas e ações num diálogo.</>}
      sections={[
        {
          title: 'Curadoria',
          good: { caption: 'Sugestões antes de digitar, agrupadas por tipo.', node: <div>Ações: Novo · Exportar ｜ Navegar: Clientes</div> },
          bad: { caption: 'Para escolher um valor num campo, use Selector.', node: <div>Paleta de comandos com as 27 UFs</div> },
        },
      ]}
      tips={['Dê resultados iniciais (bootstrap).', 'auxiliaryData.group cria as seções.', 'Linhas não podem conter botões nem links.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'CommandPalette', 'createStaticSource'],
      extraImports: [useStateImport, '', "const source = createStaticSource([{ id: 'novo', label: 'Novo pedido', auxiliaryData: { group: 'Ações' } }])"],
      setup: ['const [isOpen, setOpen] = useState(false)', ''],
      body: [
        line('<>'),
        line('  <Button label="Abrir comandos" onClick={() => setOpen(true)} />'),
        ...jsx('CommandPalette', [
          line('isOpen={isOpen}'),
          line('onOpenChange={setOpen}'),
          line('searchSource={source}'),
          line('label="Comandos"'),
          str('emptySearchText', v.emptySearchText, 'No results'),
          num('width', v.width, 640),
          num('maxHeight', v.maxHeight, 480),
        ]).map((l) => ({ ...l, text: `  ${l.text}` })),
        line('</>'),
      ],
    }),
  props: propTable<CommandPaletteProps>()([
    { name: 'isOpen', type: 'boolean', default: '—', description: 'Aberta.' },
    { name: 'onOpenChange', type: '(isOpen) => void', default: '—', description: 'Abrir e fechar.' },
    { name: 'searchSource', type: 'SearchSource', default: '—', description: 'search e bootstrap.' },
    { name: 'renderItem', type: '(item, selecionado) => ReactNode', default: '—', description: 'Desenho de cada linha.' },
    { name: 'emptySearchText', type: 'ReactNode', default: "'No results'", description: 'Busca sem resultado.' },
    { name: 'emptyBootstrapText', type: 'ReactNode', default: "'Type to search'", description: 'Antes de digitar.' },
    { name: 'value', type: 'string', default: '—', description: 'No modo de escolha.' },
    { name: 'label', type: 'string', default: "'Command palette'", description: 'Nome do diálogo.' },
    { name: 'width', type: 'number | string', default: '640', description: 'Largura.' },
    { name: 'maxHeight', type: 'number | string', default: '480', description: 'Altura máxima.' },
    { name: 'isInline', type: 'boolean', default: 'false', description: 'Sem modal, para prévias.' },
  ]),
}

export default doc
