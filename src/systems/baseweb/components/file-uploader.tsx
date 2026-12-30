import { useState } from 'react'
import { FileUploader, type FileRow, type FileUploaderProps } from 'baseui/file-uploader'
import { flag, jsx, num, propTable, str } from '../../code'
import { bool, range, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, state, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [rows, setRows] = useState<FileRow[]>([])
  return (
    <div style={{ width: 340 }}>
      <FileUploader fileRows={rows} setFileRows={setRows} label={String(values.label)} hint={String(values.hint)} maxFiles={Number(values.maxFiles)} itemPreview={values.itemPreview as boolean} />
      <p style={{ fontSize: 12, textAlign: 'center' }}>Os arquivos ficam só no seu navegador.</p>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Título', 'Envie sua CNH'),
    txt('hint', 'Dica', 'PDF ou foto, até 5 MB'),
    range('maxFiles', 'Máximo de arquivos', 2, [1, 5, 1]),
    bool('itemPreview', 'Miniaturas', true),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="Recebe arquivos por arraste ou pelo seletor e mostra o andamento de cada um." tips={['Diga os formatos e o tamanho aceitos antes do envio.', 'Para enviar de verdade, implemente processFileOnDrop.']} />,
  code: (v) =>
    example({
      from: 'file-uploader',
      imports: ['FileUploader', 'type FileRow'],
      extraImports: [useStateImport],
      setup: [state('rows', '[]', 'FileRow[]')],
      body: jsx('FileUploader', [{ text: 'fileRows={rows}' }, { text: 'setFileRows={setRows}' }, str('label', v.label, ''), str('hint', v.hint, ''), num('maxFiles', v.maxFiles), flag('itemPreview', v.itemPreview)]),
    }),
  props: propTable<FileUploaderProps>()([
    { name: 'fileRows', type: 'FileRow[]', default: 'obrigatório', description: 'Arquivos na lista.' },
    { name: 'setFileRows', type: '(linhas) => void', default: 'obrigatório', description: 'Atualiza a lista.' },
    { name: 'processFileOnDrop', type: '(arquivo, id, linhas) => Promise', default: '—', description: 'Envio de cada arquivo.' },
    { name: 'maxFiles', type: 'number', default: '—', description: 'Limite.' },
    { name: 'itemPreview', type: 'boolean', default: 'false', description: 'Miniatura de imagens.' },
    { name: 'label', type: 'string', default: '—', description: 'Título.' },
    { name: 'hint', type: 'string', default: '—', description: 'Ajuda.' },
  ]),
}
export default doc
