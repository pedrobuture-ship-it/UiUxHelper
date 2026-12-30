import { useState } from 'react'
import Box from '@cloudscape-design/components/box'
import FileDropzone, { type FileDropzoneProps, useFilesDragging } from '@cloudscape-design/components/file-dropzone'
import FileInput from '@cloudscape-design/components/file-input'
import FileTokenGroup from '@cloudscape-design/components/file-token-group'
import SpaceBetween from '@cloudscape-design/components/space-between'
import { line, propTable } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [files, setFiles] = useState<File[]>([])
  const { areFilesDragging } = useFilesDragging()
  return (
    <div className="cs-field">
      <SpaceBetween size="s">
        {/* A área aparece quando se arrasta um arquivo; "sempre visível" é só para a demonstração. */}
        {values.always || areFilesDragging ? (
          <FileDropzone onChange={({ detail }) => setFiles((f) => [...f, ...detail.value])}>
            <Box textAlign="center">{String(values.text)}</Box>
          </FileDropzone>
        ) : (
          <Box textAlign="center" color="text-body-secondary">
            Arraste um arquivo para cá.
          </Box>
        )}
        {values.input ? (
          <Box textAlign="center">
            <FileInput value={files} multiple onChange={({ detail }) => setFiles(detail.value)}>
              Escolher arquivos
            </FileInput>
          </Box>
        ) : null}
        <FileTokenGroup items={files.map((file) => ({ file }))} onDismiss={({ detail }) => setFiles(files.filter((_, i) => i !== detail.fileIndex))} />
      </SpaceBetween>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('text', 'Texto da área', 'Solte os arquivos aqui', { prop: 'children' }),
    bool('always', 'Sempre visível', true, { prop: false, hint: 'No uso normal, ela surge só ao arrastar, com o hook useFilesDragging.' }),
    bool('input', 'Botão de escolha junto', true, { prop: false }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Área para <b>soltar arquivos</b>. Vale quando o File upload não serve, como numa conversa. Ofereça sempre um botão,
          porque arrastar não funciona com teclado.
        </>
      }
      sections={[
        {
          title: 'O que vai dentro',
          good: { caption: 'Uma frase curta.', node: <FileDropzone onChange={() => {}}><Box textAlign="center">Solte os arquivos aqui</Box></FileDropzone> },
          bad: { caption: 'Controles e textos longos atrapalham o alvo.', node: <FileDropzone onChange={() => {}}><Box>Formatos, limites, termos, perguntas frequentes e outras informações dentro da área.</Box></FileDropzone> },
        },
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['FileDropzone', ...(v.input ? ['FileInput'] : [])],
      extraImports: [useStateImport, "import { useFilesDragging } from '@cloudscape-design/components/file-dropzone'"],
      setup: ['const [files, setFiles] = useState<File[]>([])', ...(v.always ? [] : ['const { areFilesDragging } = useFilesDragging()']), ''],
      body: [
        '<>',
        on('always', !v.always, '  {areFilesDragging && ('),
        '  <FileDropzone onChange={({ detail }) => setFiles(detail.value)}>',
        line(`    {${JSON.stringify(v.text)}}`, 'text'),
        '  </FileDropzone>',
        on('always', !v.always, '  )}'),
        on('input', v.input, '  <FileInput value={files} multiple onChange={({ detail }) => setFiles(detail.value)}>Escolher arquivos</FileInput>'),
        '  <p>{files.length} arquivo(s)</p>',
        '</>',
      ],
    }),
  props: propTable<FileDropzoneProps>()([
    { name: 'onChange', type: '({ detail: { value } }) => void', default: '—', description: 'Arquivos soltos.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Texto da área.' },
  ]),
}

export default doc
