import { useState } from 'react'
import FileUpload, { type FileUploadProps } from '@cloudscape-design/components/file-upload'
import FormField from '@cloudscape-design/components/form-field'
import { flag, jsx, line, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { Field } from '../demo'
import { example, on, useStateImport } from '../kit'

const fake = () => new File(['exemplo'], 'relatorio.csv', { type: 'text/csv', lastModified: Date.UTC(2026, 0, 15) })

function Demo({ values }: { values: Values }) {
  const [files, setFiles] = useState<File[]>(() => [fake()])
  return (
    <Field values={{ fieldLabel: values.label ?? 'Planilhas', description: '' }}>
      <FileUpload
        value={files}
        onChange={({ detail }) => setFiles(detail.value)}
        multiple={values.multiple as boolean}
        accept=".csv"
        showFileSize={values.size as boolean}
        showFileLastModified={values.date as boolean}
        showFileThumbnail={values.thumbnail as boolean}
        constraintText={values.constraint ? 'Somente CSV, até 5 MB.' : undefined}
        errorText={values.error ? 'Há um arquivo com problema.' : undefined}
        fileErrors={values.error ? files.map((_, i) => (i === 0 ? 'O arquivo passa de 5 MB.' : null)) : undefined}
        tokenLimit={3}
      />
    </Field>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('multiple', 'Vários arquivos'),
    bool('constraint', 'Regra à vista', true, { prop: 'constraintText' }),
    bool('size', 'Tamanho', true, { prop: 'showFileSize' }),
    bool('date', 'Data de alteração', false, { prop: 'showFileLastModified' }),
    bool('thumbnail', 'Miniatura', false, { prop: 'showFileThumbnail' }),
    bool('error', 'Erro num arquivo', false, { prop: 'fileErrors' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Campo completo de <b>envio de arquivos</b>: botão, área de soltar e a lista do que foi escolhido, para enviar com
          o formulário.
        </>
      }
      sections={[
        {
          title: 'Regras antes',
          good: { caption: 'Tipo e tamanho ditos antes da escolha.', node: <Demo values={{ constraint: true, size: true, label: 'Planilha' }} /> },
          bad: { caption: 'A pessoa só descobre a regra pelo erro.', node: <Demo values={{ error: true, label: 'Arquivo' }} /> },
        },
      ]}
      tips={['Data e miniatura só quando ajudam a distinguir os arquivos.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['FileUpload', 'FormField'],
      extraImports: [useStateImport],
      setup: [line('const [files, setFiles] = useState<File[]>([])'), line('')],
      body: [
        '<FormField label="Planilhas">',
        '  <FileUpload',
        '    value={files}',
        '    onChange={({ detail }) => setFiles(detail.value)}',
        '    accept=".csv"',
        on('multiple', v.multiple, '    multiple'),
        on('constraint', v.constraint, '    constraintText="Somente CSV, até 5 MB."'),
        on('size', v.size, '    showFileSize'),
        on('date', v.date, '    showFileLastModified'),
        on('thumbnail', v.thumbnail, '    showFileThumbnail'),
        on('error', v.error, "    fileErrors={files.map((file) => (file.size > 5e6 ? 'O arquivo passa de 5 MB.' : null))}"),
        '  />',
        '</FormField>',
      ],
    }),
  props: propTable<FileUploadProps>()([
    { name: 'value', type: 'ReadonlyArray<File>', default: '—', description: 'Arquivos escolhidos.' },
    { name: 'onChange', type: '({ detail: { value } }) => void', default: '—', description: 'Inclusão ou remoção.' },
    { name: 'multiple', type: 'boolean', default: '—', description: 'Vários arquivos.' },
    { name: 'accept', type: 'string', default: '—', description: 'Tipos aceitos.' },
    { name: 'constraintText', type: 'ReactNode', default: '—', description: 'Regra de envio.' },
    { name: 'errorText', type: 'ReactNode', default: '—', description: 'Erro do campo.' },
    { name: 'fileErrors', type: 'ReadonlyArray<string | null>', default: '—', description: 'Erro por arquivo.' },
    { name: 'showFileSize', type: 'boolean', default: '—', description: 'Mostra o tamanho.' },
    { name: 'showFileLastModified', type: 'boolean', default: '—', description: 'Mostra a data.' },
    { name: 'showFileThumbnail', type: 'boolean', default: '—', description: 'Mostra miniatura de imagem.' },
    { name: 'tokenLimit', type: 'number', default: '—', description: 'Arquivos antes de “mostrar mais”.' },
  ]),
}

export default doc
