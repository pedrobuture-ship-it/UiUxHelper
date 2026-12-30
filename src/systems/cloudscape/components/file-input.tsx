import { useState } from 'react'
import FileInput, { type FileInputProps } from '@cloudscape-design/components/file-input'
import FileTokenGroup from '@cloudscape-design/components/file-token-group'
import SpaceBetween from '@cloudscape-design/components/space-between'
import { flag, jsx, line, propTable } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [files, setFiles] = useState<readonly File[]>([])
  return (
    <SpaceBetween size="xs" alignItems="center">
      <FileInput
        value={files}
        onChange={({ detail }) => setFiles(detail.value)}
        variant={values.variant as FileInputProps['variant']}
        multiple={values.multiple as boolean}
        accept={values.pdf ? '.pdf' : undefined}
        ariaLabel={String(values.label)}
      >
        {String(values.label)}
      </FileInput>
      <FileTokenGroup items={files.map((file) => ({ file }))} onDismiss={({ detail }) => setFiles(files.filter((_, i) => i !== detail.fileIndex))} />
    </SpaceBetween>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Texto', 'Escolher arquivo', { prop: 'children' }),
    choice('variant', 'Variante', 'button', [
      ['button', 'Botão'],
      ['icon', 'Ícone', 'Em barras apertadas, como a de um prompt.'],
    ]),
    bool('multiple', 'Vários arquivos'),
    bool('pdf', 'Aceitar só PDF', false, { prop: 'accept' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Só o <b>gatilho</b> de escolha. Para um campo completo, use File upload; este serve para montar experiências
          próprias, como a de um prompt, junto de File token group e File dropzone.
        </>
      }
      sections={[
        {
          title: 'Mostre o que foi escolhido',
          good: { caption: 'Os arquivos viram tokens removíveis.', node: <Demo values={{ label: 'Anexar', variant: 'button', multiple: true }} /> },
          bad: { caption: 'Sem lista, não há como conferir.', node: <FileInput value={[]} onChange={() => {}}>Anexar</FileInput> },
        },
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['FileInput'],
      extraImports: [useStateImport],
      setup: [line('const [files, setFiles] = useState<readonly File[]>([])'), line('')],
      body: jsx(
        'FileInput',
        [
          { text: 'value={files}' },
          { text: 'onChange={({ detail }) => setFiles(detail.value)}' },
          on('variant', v.variant === 'icon', 'variant="icon"'),
          flag('multiple', v.multiple),
          on('pdf', v.pdf, 'accept=".pdf"'),
          { key: 'label', text: `ariaLabel={${JSON.stringify(v.label)}}` },
        ],
        [line(`{${JSON.stringify(v.label)}}`, 'label')],
      ),
    }),
  props: propTable<FileInputProps>()([
    { name: 'value', type: 'ReadonlyArray<File>', default: '—', description: 'Arquivos escolhidos.' },
    { name: 'onChange', type: '({ detail: { value } }) => void', default: '—', description: 'Nova seleção.' },
    { name: 'variant', type: "'button' | 'icon'", default: '—', description: 'Botão com texto ou só ícone.' },
    { name: 'multiple', type: 'boolean', default: '—', description: 'Mais de um arquivo.' },
    { name: 'accept', type: 'string', default: '—', description: 'Tipos aceitos.' },
    { name: 'ariaLabel', type: 'string', default: '—', description: 'Nome do botão.' },
    { name: 'children', type: 'string', default: '—', description: 'Texto do botão.' },
  ]),
}

export default doc
