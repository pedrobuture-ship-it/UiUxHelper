import { Button, FileTrigger, type FileTriggerProps } from '@react-spectrum/s2'
import { useState } from 'react'
import { jsx, line, propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, useStateImport } from '../kit'

function Picked({ v }: { v: Values }) {
  const [names, setNames] = useState('')
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
      <FileTrigger
        acceptedFileTypes={v.types ? String(v.types).split(',') : undefined}
        allowsMultiple={v.allowsMultiple as boolean}
        acceptDirectory={v.acceptDirectory as boolean}
        onSelect={(files) => setNames(Array.from(files ?? [], (f) => f.name).join(', '))}
      >
        <Button variant="secondary">{v.acceptDirectory ? 'Escolher pasta' : v.allowsMultiple ? 'Escolher arquivos' : 'Escolher arquivo'}</Button>
      </FileTrigger>
      <small>{names || 'Nada escolhido.'}</small>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('types', 'Tipos aceitos', '', [['', 'Todos'], ['image/*', 'Imagens'], ['.pdf,.txt', 'PDF e texto']], { prop: 'acceptedFileTypes' }),
    bool('allowsMultiple', 'Vários arquivos'),
    bool('acceptDirectory', 'Pasta inteira'),
  ],
  Preview: ({ values }) => <Picked v={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          FileTrigger liga qualquer botão à <b>janela de arquivos</b> do sistema. Para também aceitar arrastar e soltar, ponha-o dentro de um <b>DropZone</b>.
        </>
      }
      sections={[
        {
          title: 'Texto do botão',
          good: {
            caption: 'Diz o que será escolhido.',
            node: (
              <FileTrigger>
                <Button variant="secondary">Escolher foto de perfil</Button>
              </FileTrigger>
            ),
          },
          bad: {
            caption: '"Procurar" não diz o que se procura.',
            node: (
              <FileTrigger>
                <Button variant="secondary">Procurar…</Button>
              </FileTrigger>
            ),
          },
        },
      ]}
      tips={['O filtro de tipos ajuda, mas não substitui a validação no servidor.', 'Mostre o nome do que foi escolhido: o componente não faz isso.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'FileTrigger'],
      extraImports: [useStateImport],
      setup: [line('const [files, setFiles] = useState<File[]>([])')],
      body: jsx(
        'FileTrigger',
        [
          !!v.types && { key: 'types', text: `acceptedFileTypes={[${String(v.types).split(',').map((t) => `'${t}'`).join(', ')}]}` },
          !!v.allowsMultiple && { key: 'allowsMultiple', text: 'allowsMultiple' },
          !!v.acceptDirectory && { key: 'acceptDirectory', text: 'acceptDirectory' },
          line('onSelect={(list) => setFiles(Array.from(list ?? []))}'),
        ],
        [line('<Button variant="secondary">')!, line('  {files.length ? `${files.length} escolhido(s)` : \'Escolher arquivo\'}'), line('</Button>')],
      ),
    }),
  props: propTable<FileTriggerProps>()([
    { name: 'onSelect', type: '(files: FileList | null) => void', default: '—', description: 'Chamado com os arquivos escolhidos.' },
    { name: 'acceptedFileTypes', type: 'string[]', default: '—', description: 'Tipos MIME ou extensões aceitos.' },
    { name: 'allowsMultiple', type: 'boolean', default: 'false', description: 'Permite escolher vários.' },
    { name: 'acceptDirectory', type: 'boolean', default: 'false', description: 'Escolhe uma pasta.' },
    { name: 'defaultCamera', type: "'user' | 'environment'", default: '—', description: 'Abre a câmera em celulares.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'O elemento que abre a janela, como um Button.' },
  ]),
}

export default doc
