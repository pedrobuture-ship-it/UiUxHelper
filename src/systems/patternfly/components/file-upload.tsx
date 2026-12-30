import { useState } from 'react'
import { FileUpload, type FileUploadProps } from '@patternfly/react-core'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState('')
  const [filename, setFilename] = useState('')
  const [loading, setLoading] = useState(false)
  const text = values.type === 'text'
  return (
    <FileUpload
      id="pf-file-upload"
      type={text ? 'text' : undefined}
      value={value}
      filename={filename}
      filenamePlaceholder="Arraste um arquivo ou procure"
      filenameAriaLabel="Arquivo escolhido"
      browseButtonText="Procurar"
      clearButtonText="Limpar"
      aria-label="Conteúdo do arquivo"
      validated={values.validated as FileUploadProps['validated']}
      isReadOnly={values.isReadOnly as boolean}
      isDisabled={values.isDisabled as boolean}
      hideDefaultPreview={values.hideDefaultPreview as boolean}
      allowEditingUploadedText={!values.isReadOnly}
      isLoading={loading}
      onFileInputChange={(_, file) => setFilename(file.name)}
      onReadStarted={() => setLoading(true)}
      onReadFinished={() => setLoading(false)}
      onDataChange={(_, data) => setValue(data)}
      onTextChange={(_, data) => setValue(data)}
      onClearClick={() => {
        setValue('')
        setFilename('')
      }}
    />
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('type', 'Tipo', 'text', [['text', 'Texto', 'Mostra e deixa editar o conteúdo.'], ['file', 'Arquivo', 'Só o nome do arquivo.']]),
    choice('validated', 'Validação', 'default', [['default', 'Normal'], ['success', 'Sucesso'], ['error', 'Erro']]),
    bool('hideDefaultPreview', 'Sem prévia', false),
    bool('isReadOnly', 'Só leitura'),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div className="ptf-wide">
      <Demo key={String(values.type)} values={values} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          File upload envia <b>um arquivo</b> (ou o texto dele), por botão ou arrastando. Para vários, use Multiple file
          upload.
        </>
      }
      sections={[
        {
          title: 'Restrições',
          good: { caption: 'Diz antes o que é aceito.', node: <div className="stack"><Demo values={{ type: 'file', validated: 'default' }} /><small>Arquivo .yaml de até 1 MB.</small></div> },
          bad: { caption: 'A pessoa só descobre a regra depois de errar.', node: <Demo values={{ type: 'file', validated: 'error' }} /> },
        },
      ]}
      tips={['Use dropzoneProps para limitar tipo e tamanho, e explique o erro com helper text.', 'Os exemplos leem o arquivo só no navegador; nada é enviado.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['FileUpload'],
      extraImports: [useStateImport],
      setup: [line("const [value, setValue] = useState('')"), line("const [filename, setFilename] = useState('')"), line('')],
      body: jsx('FileUpload', [
        { text: 'id="arquivo"' },
        v.type === 'text' ? str('type', v.type) : false,
        { text: 'value={value}' },
        { text: 'filename={filename}' },
        { text: 'browseButtonText="Procurar" clearButtonText="Limpar"' },
        str('validated', v.validated, 'default'),
        flag('hideDefaultPreview', v.hideDefaultPreview),
        flag('isReadOnly', v.isReadOnly),
        flag('isDisabled', v.isDisabled),
        { text: 'onFileInputChange={(_, file) => setFilename(file.name)}' },
        { text: 'onDataChange={(_, data) => setValue(data)}' },
        { text: "onClearClick={() => { setValue(''); setFilename('') }}" },
      ]),
    }),
  props: propTable<FileUploadProps>()([
    { name: 'id', type: 'string', default: '— (obrigatório)', description: 'Identificador.' },
    { name: 'type', type: "'text' | 'dataURL'", default: '—', description: 'Como ler o arquivo; sem tipo, guarda o File.' },
    { name: 'value', type: 'string | File', default: '—', description: 'Conteúdo.' },
    { name: 'filename', type: 'string', default: '—', description: 'Nome mostrado.' },
    { name: 'dropzoneProps', type: 'DropzoneOptions', default: '—', description: 'Tipos e tamanho aceitos.' },
    { name: 'validated', type: "'default' | 'success' | 'error'", default: "'default'", description: 'Validação.' },
    { name: 'isLoading', type: 'boolean', default: '—', description: 'Lendo o arquivo.' },
    { name: 'hideDefaultPreview', type: 'boolean', default: 'false', description: 'Esconde a área de prévia.' },
    { name: 'isReadOnly', type: 'boolean', default: 'false', description: 'Impede editar o texto.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa.' },
  ]),
}

export default doc
