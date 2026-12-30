import { useState } from 'react'
import { MultipleFileUpload, MultipleFileUploadMain, MultipleFileUploadStatus, MultipleFileUploadStatusItem, type MultipleFileUploadProps } from '@patternfly/react-core'
import { UploadIcon } from '@patternfly/react-icons'
import { flag, jsx, line, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [files, setFiles] = useState<File[]>([])
  return (
    <MultipleFileUpload isHorizontal={values.isHorizontal as boolean} dropzoneProps={{ accept: { 'text/*': ['.txt', '.md', '.csv', '.yaml'] } }} onFileDrop={(_, dropped) => setFiles((old) => [...old, ...dropped])}>
      <MultipleFileUploadMain
        titleIcon={<UploadIcon />}
        titleText="Arraste arquivos para cá"
        titleTextSeparator="ou"
        browseButtonText="Procurar"
        infoText={values.info ? 'Aceita .txt, .md, .csv e .yaml. Nada é enviado.' : undefined}
        isUploadButtonHidden={values.isUploadButtonHidden as boolean}
      />
      {files.length > 0 && (
        <MultipleFileUploadStatus statusToggleText={`${files.length} arquivo(s)`} statusToggleIcon="success">
          {files.map((file, i) => (
            <MultipleFileUploadStatusItem key={`${file.name}-${i}`} file={file} buttonAriaLabel={`Remover ${file.name}`} progressAriaLabel={`Leitura de ${file.name}`} onClearClick={() => setFiles(files.filter((f) => f !== file))} />
          ))}
        </MultipleFileUploadStatus>
      )}
    </MultipleFileUpload>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('isHorizontal', 'Horizontal', false, { hint: 'Ocupa menos altura.' }),
    bool('info', 'Texto de ajuda', true, { prop: 'infoText' }),
    bool('isUploadButtonHidden', 'Sem botão', false, { hint: 'Só arrastar; prefira manter o botão para quem usa teclado.' }),
  ],
  Preview: ({ values }) => (
    <div className="ptf-wide">
      <Demo values={values} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Multiple file upload recebe <b>vários arquivos</b> numa área de arrastar, com o andamento de cada um.
        </>
      }
      sections={[
        {
          title: 'Acesso',
          good: { caption: 'Arrastar e também um botão.', node: <Demo values={{ info: true }} /> },
          bad: { caption: 'Só arrastar exclui teclado e toque.', node: <Demo values={{ isUploadButtonHidden: true }} /> },
        },
      ]}
      tips={['Mostre o resultado de cada arquivo e permita remover.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['MultipleFileUpload', 'MultipleFileUploadMain', 'MultipleFileUploadStatus', 'MultipleFileUploadStatusItem'],
      extraImports: [useStateImport, icons('UploadIcon')],
      setup: [line('const [files, setFiles] = useState<File[]>([])'), line('')],
      body: jsx(
        'MultipleFileUpload',
        [flag('isHorizontal', v.isHorizontal), { text: 'onFileDrop={(_, dropped) => setFiles((old) => [...old, ...dropped])}' }],
        [
          line('<MultipleFileUploadMain titleIcon={<UploadIcon />} titleText="Arraste arquivos para cá"'),
          ...(v.info ? [line('  infoText="Aceita .txt e .csv."', 'info')] : []),
          line(`  titleTextSeparator="ou" browseButtonText="Procurar"${v.isUploadButtonHidden ? ' isUploadButtonHidden' : ''} />`, 'isUploadButtonHidden'),
          line('<MultipleFileUploadStatus statusToggleText={`${files.length} arquivo(s)`}>'),
          line('  {files.map((file) => <MultipleFileUploadStatusItem key={file.name} file={file} />)}'),
          line('</MultipleFileUploadStatus>'),
        ],
      ),
    }),
  props: propTable<MultipleFileUploadProps>()([
    { name: 'onFileDrop', type: '(event, files) => void', default: '—', description: 'Arquivos escolhidos ou soltos.' },
    { name: 'dropzoneProps', type: 'DropzoneOptions', default: '—', description: 'Tipos e tamanho aceitos (react-dropzone).' },
    { name: 'isHorizontal', type: 'boolean', default: 'false', description: 'Disposição horizontal.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'MultipleFileUploadMain e MultipleFileUploadStatus.' },
  ]),
}

export default doc
