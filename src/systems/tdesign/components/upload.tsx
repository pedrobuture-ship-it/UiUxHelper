import { Upload, type UploadFile, type UploadProps } from 'tdesign-react'
import { useState } from 'react'
import { flag, jsx, line, propTable, raw, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { disabledDoc, example, lines } from '../kit'

const picture = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="#d9e1ff"/><circle cx="55" cy="25" r="9" fill="#e37318"/><path d="M0 80 28 38l18 24 12-14 22 32z" fill="#0052d9"/></svg>')}`

// Envio de mentira: nada sai do navegador.
const fakeSend: UploadProps['requestMethod'] = async (files) => {
  const list = Array.isArray(files) ? files : [files]
  return { status: 'success', response: { url: list[0].raw ? URL.createObjectURL(list[0].raw) : picture } }
}

const START: Record<string, UploadFile[]> = {
  file: [{ name: 'contrato.pdf', size: 184320, status: 'success', url: 'data:text/plain,exemplo' }],
  image: [{ name: 'paisagem.svg', size: 2048, status: 'success', url: picture }],
}

function Demo({ values: v }: { values: Values }) {
  const theme = v.theme as NonNullable<UploadProps['theme']>
  const images = theme.startsWith('image')
  const [files, setFiles] = useState<UploadFile[]>(START[images ? 'image' : 'file'])
  return (
    <div className="td-full" style={{ display: 'grid', justifyItems: 'center', overflowX: 'auto' }}>
      <Upload
        files={files}
        onChange={setFiles}
        requestMethod={fakeSend}
        theme={theme}
        multiple={v.multiple as boolean}
        draggable={v.draggable as boolean}
        autoUpload={v.auto as boolean}
        accept={images ? 'image/*' : undefined}
        sizeLimit={v.limit ? { size: 2, unit: 'MB' } : undefined}
        max={v.max ? 3 : 0}
        tips={v.tips ? 'Nada é enviado: este exemplo roda só no seu navegador.' : undefined}
        disabled={v.disabled as boolean}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('theme', 'Formato', 'file', [
      ['file', 'Botão'],
      ['file-input', 'Campo'],
      ['file-flow', 'Tabela', 'Lista em colunas, pensada para vários arquivos.'],
      ['image', 'Imagem'],
      ['image-flow', 'Galeria', 'Várias imagens em cartões.'],
    ], { prop: 'theme' }),
    bool('multiple', 'Vários arquivos', false, { prop: 'multiple' }),
    bool('draggable', 'Arrastar e soltar', false, { prop: 'draggable' }),
    bool('auto', 'Enviar ao escolher', true, { prop: 'autoUpload' }),
    bool('limit', 'Limite de 2 MB', false, { prop: 'sizeLimit' }),
    bool('max', 'Máximo de 3', false, { prop: 'max', hint: 'Vale com vários arquivos.' }),
    bool('tips', 'Texto de ajuda', true, { prop: 'tips' }),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo key={String(values.theme)} values={values} />,
  Usage: () => (
    <Usage
      intro={<>Upload serve para <b>escolher e enviar arquivos</b>, mostrando em que pé cada um está.</>}
      sections={[
        {
          title: 'Regras antes da escolha',
          good: { caption: 'Tipo e tamanho aceitos à vista.', node: <Upload tips="PDF de até 2 MB." requestMethod={fakeSend} /> },
          bad: { caption: 'Sem aviso, a pessoa só descobre quando dá erro.', node: <Upload requestMethod={fakeSend} /> },
        },
      ]}
      tips={['Mostre os estados: inicial, arrastando, enviando, enviado e falhou.', 'Deixe claro como trocar ou remover um arquivo.']}
    />
  ),
  code: (v) => {
    const images = String(v.theme).startsWith('image')
    return example({
      imports: ['Upload'],
      extraImports: [line("import { useState } from 'react'"), line("import type { UploadFile } from 'tdesign-react'")],
      setup: lines('const [files, setFiles] = useState<UploadFile[]>([])'),
      body: jsx('Upload', [
        line('files={files}'),
        line('onChange={setFiles}'),
        line('action="/api/arquivos"'),
        str('theme', v.theme, 'file'),
        raw('theme', images, 'accept="image/*"'),
        flag('multiple', v.multiple),
        flag('draggable', v.draggable),
        raw('auto', !v.auto, 'autoUpload={false}'),
        raw('limit', v.limit, "sizeLimit={{ size: 2, unit: 'MB' }}"),
        raw('max', v.max, 'max={3}'),
        raw('tips', v.tips, 'tips="Até 2 MB por arquivo."'),
        flag('disabled', v.disabled),
      ]),
    })
  },
  props: propTable<UploadProps>()([
    { name: 'files', type: 'UploadFile[]', default: '[]', description: 'Arquivos (ou defaultFiles).' },
    { name: 'action', type: 'string', default: "''", description: 'Endereço que recebe o envio.' },
    { name: 'requestMethod', type: '(files) => Promise<response>', default: '—', description: 'Envio feito por você.' },
    { name: 'theme', type: "'file' | 'file-input' | 'file-flow' | 'image' | 'image-flow' | 'custom'", default: "'file'", description: 'Formato da lista.' },
    { name: 'multiple', type: 'boolean', default: 'false', description: 'Vários arquivos.' },
    { name: 'draggable', type: 'boolean', default: '—', description: 'Área para arrastar.' },
    { name: 'autoUpload', type: 'boolean', default: 'true', description: 'Envia assim que escolhe.' },
    { name: 'accept', type: 'string', default: "''", description: 'Tipos aceitos, como no HTML.' },
    { name: 'sizeLimit', type: 'number | { size, unit }', default: '—', description: 'Tamanho máximo.' },
    { name: 'max', type: 'number', default: '0', description: 'Quantidade máxima; 0 é sem limite.' },
    { name: 'tips', type: 'TNode', default: '—', description: 'Texto de ajuda.' },
    { name: 'beforeUpload', type: '(file) => boolean | Promise<boolean>', default: '—', description: 'Pode recusar um arquivo.' },
    disabledDoc,
    { name: 'onChange', type: '(files, context) => void', default: '—', description: 'Mudou a lista.' },
    { name: 'onFail', type: '(context) => void', default: '—', description: 'O envio falhou.' },
  ]),
}

export default doc
