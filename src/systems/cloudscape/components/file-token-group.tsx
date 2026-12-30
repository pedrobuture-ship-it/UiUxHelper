import { useState } from 'react'
import FileTokenGroup, { type FileTokenGroupProps } from '@cloudscape-design/components/file-token-group'
import { line, num, jsx, propTable, str } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on, useStateImport } from '../kit'

const make = (name: string, size: number) => new File([new Uint8Array(size)], name, { lastModified: Date.UTC(2026, 0, 15) })

function Demo({ values }: { values: Values }) {
  const [files, setFiles] = useState(() => [make('contrato.pdf', 48_000), make('planilha.csv', 12_000), make('foto.png', 230_000)])
  return (
    <div className="cs-field">
      <FileTokenGroup
        items={files.map((file, i) => ({ file, loading: !!values.loading && i === 0, errorText: values.error && i === 1 ? 'Formato não aceito.' : undefined }))}
        onDismiss={({ detail }) => setFiles(files.filter((_, i) => i !== detail.fileIndex))}
        alignment={values.alignment as FileTokenGroupProps['alignment']}
        showFileSize={values.size as boolean}
        showFileLastModified={values.date as boolean}
        limit={values.limit as number}
        readOnly={values.readOnly as boolean}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('alignment', 'Arranjo', 'vertical', [
      ['vertical', 'Empilhado', 'O padrão, fácil de percorrer.'],
      ['horizontal', 'Lado a lado', 'Quando falta altura, como num prompt.'],
    ]),
    bool('size', 'Tamanho', true, { prop: 'showFileSize' }),
    bool('date', 'Data', false, { prop: 'showFileLastModified' }),
    bool('loading', 'Um enviando', false, { prop: 'items' }),
    bool('error', 'Um com erro', false, { prop: 'items' }),
    bool('readOnly', 'Somente leitura'),
    range('limit', 'Quantos à vista', 3, [1, 3, 1]),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Mostra os <b>arquivos escolhidos</b>, com remoção. Acompanha File input e File dropzone quando o File upload não
          serve.
        </>
      }
      sections={[
        {
          title: 'Muitos arquivos',
          good: { caption: 'Um limite, com "mostrar mais".', node: <Demo values={{ limit: 2, size: true }} /> },
          bad: { caption: 'Todos abertos, a lista cresce sem fim.', node: <Demo values={{ limit: 3, size: true, date: true }} /> },
        },
      ]}
      tips={['Para centenas de arquivos, use uma tabela paginada.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['FileTokenGroup'],
      extraImports: [useStateImport],
      setup: [line("const [files, setFiles] = useState([new File([''], 'contrato.pdf')])"), line('')],
      body: jsx('FileTokenGroup', [
        v.loading || v.error
          ? { key: v.error ? 'error' : 'loading', text: `items={files.map((file) => ({ file${v.loading ? ', loading: true' : ''}${v.error ? ", errorText: 'Formato não aceito.'" : ''} }))}` }
          : { text: 'items={files.map((file) => ({ file }))}' },
        { text: 'onDismiss={({ detail }) => setFiles(files.filter((_, i) => i !== detail.fileIndex))}' },
        str('alignment', v.alignment, 'vertical'),
        on('size', v.size, 'showFileSize'),
        on('date', v.date, 'showFileLastModified'),
        num('limit', v.limit, 3),
        on('readOnly', v.readOnly, 'readOnly'),
      ]),
    }),
  props: propTable<FileTokenGroupProps>()([
    { name: 'items', type: 'ReadonlyArray<{ file; loading; errorText; warningText }>', default: '—', description: 'Arquivos.' },
    { name: 'onDismiss', type: '({ detail: { fileIndex } }) => void', default: '—', description: 'Pedido de remoção.' },
    { name: 'alignment', type: "'vertical' | 'horizontal'", default: '—', description: 'Arranjo.' },
    { name: 'showFileSize', type: 'boolean', default: '—', description: 'Tamanho.' },
    { name: 'showFileLastModified', type: 'boolean', default: '—', description: 'Data de alteração.' },
    { name: 'showFileThumbnail', type: 'boolean', default: '—', description: 'Miniatura.' },
    { name: 'limit', type: 'number', default: '—', description: 'Itens à vista.' },
    { name: 'readOnly', type: 'boolean', default: '—', description: 'Sem remoção.' },
  ]),
}

export default doc
