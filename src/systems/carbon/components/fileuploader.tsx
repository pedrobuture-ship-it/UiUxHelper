import { FileUploader, FileUploaderDropContainer, type FileUploaderProps } from '@carbon/react'
import { useState } from 'react'
import { flag, jsx, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

function Demo({ values }: { values: Values }) {
  const [names, setNames] = useState<string[]>([])
  if (values.drop)
    return (
      <div className="stack" style={{ width: 320 }}>
        <FileUploaderDropContainer labelText="Arraste arquivos ou clique" multiple={values.multiple as boolean} disabled={values.disabled as boolean} onAddFiles={(_, d) => setNames(d.addedFiles.map((f) => f.name))} />
        <small>{names.join(', ') || 'Nada é enviado: o arquivo fica no seu navegador.'}</small>
      </div>
    )
  return <FileUploader labelTitle={String(values.labelTitle)} labelDescription="PDF ou imagem, até 5 MB" buttonLabel="Escolher arquivo" buttonKind={values.buttonKind as 'primary'} filenameStatus="edit" iconDescription="Remover" multiple={values.multiple as boolean} disabled={values.disabled as boolean} />
}

const doc: ComponentDoc = {
  controls: [
    bool('drop', 'Área de arrastar', false, { prop: false }),
    txt('labelTitle', 'Título', 'Anexar comprovante'),
    choice('buttonKind', 'Botão', 'primary', ['primary', 'tertiary', 'ghost']),
    bool('multiple', 'Vários arquivos'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="Escolha de arquivos, por botão ou arrastando, com o nome de cada um e o botão de remover." tips={['Diga antes os formatos e o tamanho máximo.', 'Quem envia de fato é o seu código; o componente só recebe os arquivos.', 'Valide tipo e tamanho também no servidor.']} />,
  code: (v) =>
    v.drop
      ? example({ imports: ['FileUploaderDropContainer'], body: jsx('FileUploaderDropContainer', [{ key: 'drop', text: 'labelText="Arraste arquivos ou clique"' }, flag('multiple', v.multiple), flag('disabled', v.disabled), { text: 'onAddFiles={(evento, { addedFiles }) => enviar(addedFiles)}' }]), setup: [{ text: 'const enviar = (arquivos: File[]) => console.log(arquivos)' }] })
      : example({ imports: ['FileUploader'], body: jsx('FileUploader', [str('labelTitle', v.labelTitle), { text: 'buttonLabel="Escolher arquivo"' }, str('buttonKind', v.buttonKind, 'primary'), { text: 'filenameStatus="edit"' }, flag('multiple', v.multiple), flag('disabled', v.disabled)]) }),
  props: propTable<FileUploaderProps>()([
    { name: 'filenameStatus', type: "'edit' | 'uploading' | 'complete'", default: 'obrigatório', description: 'Ícone ao lado do nome.' },
    { name: 'labelTitle', type: 'string', default: '—', description: 'Título.' },
    { name: 'buttonLabel', type: 'string', default: "''", description: 'Texto do botão.' },
    { name: 'accept', type: 'string[]', default: '[]', description: 'Extensões aceitas.' },
    { name: 'multiple', type: 'boolean', default: 'false', description: 'Vários de uma vez.' },
    { name: 'onChange', type: 'ChangeEventHandler', default: '—', description: 'Ao escolher.' },
  ]),
}
export default doc
