import { InboxOutlined, PlusOutlined, UploadOutlined } from '@ant-design/icons'
import { Button, Upload, type UploadProps } from 'antd'
import { flag, jsx, line, num, propTable, str } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { disabledDoc, example, icons, lines } from '../kit'

// Nada é enviado: o exemplo finge o envio para mostrar os estados.
const fake: UploadProps['customRequest'] = ({ onSuccess, onProgress }) => {
  onProgress?.({ percent: 60 })
  setTimeout(() => onSuccess?.({}), 700)
}

const files: UploadProps['defaultFileList'] = [
  { uid: '1', name: 'contrato.pdf', status: 'done' },
  { uid: '2', name: 'comprovante.pdf', status: 'error' },
]

const doc: ComponentDoc = {
  controls: [
    bool('dragger', 'Área de arrastar', false, { prop: 'Upload.Dragger' }),
    choice('listType', 'Lista', 'text', [
      ['text', 'Nomes'],
      ['picture', 'Com miniatura'],
      ['picture-card', 'Cartões'],
      ['picture-circle', 'Círculos'],
    ]),
    bool('multiple', 'Vários de uma vez'),
    range('maxCount', 'Máximo de arquivos', 0, [0, 5, 1], { hint: '0 não limita; 1 substitui o anterior.' }),
    bool('list', 'Mostrar a lista', true, { prop: 'showUploadList' }),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values: v }) => {
    const card = v.listType === 'picture-card' || v.listType === 'picture-circle'
    const common: UploadProps = {
      customRequest: fake,
      defaultFileList: files,
      listType: v.listType as UploadProps['listType'],
      multiple: v.multiple as boolean,
      maxCount: Number(v.maxCount) || undefined,
      showUploadList: v.list as boolean,
      disabled: v.disabled as boolean,
    }
    return (
      <div className="an-wide" key={`${v.dragger}-${v.listType}`}>
        {v.dragger ? (
          <Upload.Dragger {...common}>
            <p>
              <InboxOutlined style={{ fontSize: 32 }} />
            </p>
            <p>Clique ou arraste os arquivos para cá</p>
          </Upload.Dragger>
        ) : (
          <Upload {...common}>
            {card ? (
              <button type="button" aria-label="Adicionar arquivo" style={{ border: 0, background: 'none', color: 'inherit', cursor: 'pointer' }}>
                <PlusOutlined />
                <div>Adicionar</div>
              </button>
            ) : (
              <Button icon={<UploadOutlined />} disabled={v.disabled as boolean}>
                Escolher arquivo
              </Button>
            )}
          </Upload>
        )}
      </div>
    )
  },
  Usage: () => (
    <Usage
      intro={<>Envia arquivos, com clique ou arrastando, mostrando o andamento e os erros de cada um.</>}
      sections={[
        {
          title: 'Antes de enviar',
          good: { caption: 'Formatos e tamanho ditos antes.', node: <p>PDF ou JPG, até 5 MB</p> },
          bad: { caption: 'A pessoa só descobre o limite depois do erro.', node: <p>Anexe o arquivo</p> },
        },
      ]}
      tips={[
        'Quem usa só o teclado precisa de um botão, não apenas da área de arrastar.',
        'beforeUpload pode barrar o arquivo; retornando Upload.LIST_IGNORE, ele nem entra na lista.',
        'Se desativar o Upload com um botão dentro, desative o botão também.',
      ]}
    />
  ),
  code: (v) => {
    const card = v.listType === 'picture-card' || v.listType === 'picture-circle'
    const tag = v.dragger ? 'Upload.Dragger' : 'Upload'
    return example({
      imports: v.dragger || card ? ['Upload'] : ['Button', 'Upload'],
      extraImports: [icons(!!v.dragger && 'InboxOutlined', !v.dragger && card && 'PlusOutlined', !v.dragger && !card && 'UploadOutlined')],
      body: jsx(
        tag,
        [
          line('action="/enviar"'),
          str('listType', v.listType, 'text'),
          flag('multiple', v.multiple),
          num('maxCount', v.maxCount, 0),
          !v.list && { key: 'list', text: 'showUploadList={false}' },
          flag('disabled', v.disabled),
        ],
        v.dragger
          ? lines(['<InboxOutlined />', 'dragger'], ['<p>Clique ou arraste os arquivos para cá</p>', 'dragger'])
          : card
            ? lines(['<PlusOutlined /> Adicionar', 'listType'])
            : [line(`<Button icon={<UploadOutlined />}${v.disabled ? ' disabled' : ''}>Escolher arquivo</Button>`, 'listType')],
      ),
    })
  },
  props: propTable<UploadProps>()([
    { name: 'action', type: 'string | função', default: '—', description: 'Endereço que recebe o arquivo.' },
    { name: 'accept', type: 'string', default: '—', description: 'Tipos aceitos.' },
    { name: 'listType', type: "'text' | 'picture' | 'picture-card' | 'picture-circle'", default: "'text'", description: 'Aparência da lista.' },
    { name: 'fileList', type: 'UploadFile[]', default: '—', description: 'Lista controlada.' },
    { name: 'multiple', type: 'boolean', default: 'false', description: 'Vários por vez.' },
    { name: 'maxCount', type: 'number', default: '—', description: 'Limite de arquivos.' },
    { name: 'beforeUpload', type: '(file, list) => boolean | Promise', default: '—', description: 'Confere antes de enviar.' },
    { name: 'customRequest', type: 'função', default: '—', description: 'Envio próprio.' },
    { name: 'showUploadList', type: 'boolean | objeto', default: 'true', description: 'Mostra a lista.' },
    { name: 'onChange', type: '({ file, fileList }) => void', default: '—', description: 'Cada mudança de estado.' },
    disabledDoc,
  ]),
}

export default doc
