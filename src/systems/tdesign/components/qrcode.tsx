import { QRCode, type QrCodeProps } from 'tdesign-react'
import { jsx, line, propTable, raw, str } from '../../code'
import { bool, choice, range, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { picture } from '../data'
import { example } from '../kit'

const URL_EXAMPLE = 'https://tdesign.tencent.com/'

const Demo = ({ values: v }: { values: Values }) => (
  <QRCode
    value={String(v.value)}
    type={v.type as QrCodeProps['type']}
    level={v.level as QrCodeProps['level']}
    size={Number(v.size)}
    status={v.status as QrCodeProps['status']}
    icon={v.icon ? picture('#d9e1ff', '#0052d9', 80, 80) : undefined}
    color={v.brand ? '#0052d9' : '#000000'}
    bgColor="#ffffff"
    borderless={v.borderless as boolean}
  />
)

const doc: ComponentDoc = {
  controls: [
    txt('value', 'Conteúdo', URL_EXAMPLE, { prop: 'value' }),
    choice('status', 'Situação', 'active', [['active', 'Ativo'], ['expired', 'Vencido'], ['loading', 'Carregando'], ['scanned', 'Lido']], { prop: 'status' }),
    choice('level', 'Correção de erro', 'M', [['L', 'L'], ['M', 'M'], ['Q', 'Q'], ['H', 'H', 'Aguenta mais sujeira; indicado com ícone no meio.']], { prop: 'level' }),
    range('size', 'Lado', 160, [96, 240, 8], { prop: 'size' }),
    choice('type', 'Desenho', 'canvas', [['canvas', 'Canvas'], ['svg', 'SVG']], { prop: 'type' }),
    bool('icon', 'Imagem no meio', false, { prop: 'icon' }),
    bool('brand', 'Na cor da marca', false, { prop: 'color' }),
    bool('borderless', 'Sem borda'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>QRCode transforma <b>um endereço ou texto em código para a câmera</b>, levando da tela ao celular.</>}
      sections={[
        {
          title: 'Contraste e contexto',
          good: { caption: 'Escuro sobre claro, com o que acontece ao ler.', node: <figure style={{ margin: 0, textAlign: 'center' }}><QRCode value={URL_EXAMPLE} size={110} color="#000" bgColor="#fff" /><figcaption>Abrir o site no celular</figcaption></figure> },
          bad: { caption: 'Cor clara sobre branco: a câmera falha.', node: <QRCode value={URL_EXAMPLE} size={110} color="#d9e1ff" bgColor="#fff" /> },
        },
      ]}
      tips={['Ofereça também o link em texto para quem já está no celular.', 'Teste a leitura no tamanho em que será mostrado.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['QRCode'],
      body: jsx('QRCode', [
        str('value', v.value),
        str('status', v.status, 'active'),
        str('level', v.level, 'M'),
        raw('size', Number(v.size) !== 160, `size={${v.size}}`),
        str('type', v.type, 'canvas'),
        raw('icon', v.icon, 'icon="/imagens/marca.png"'),
        line(`color="${v.brand ? '#0052d9' : '#000000'}"`, 'brand'),
        line('bgColor="#ffffff"'),
        raw('borderless', v.borderless, 'borderless'),
      ]),
    }),
  props: propTable<QrCodeProps>()([
    { name: 'value', type: 'string', default: "''", description: 'O que o código carrega.' },
    { name: 'status', type: "'active' | 'expired' | 'loading' | 'scanned'", default: "'active'", description: 'Véu de situação.' },
    { name: 'level', type: "'L' | 'M' | 'Q' | 'H'", default: "'M'", description: 'Correção de erro.' },
    { name: 'size', type: 'number', default: '160', description: 'Lado em pixels.' },
    { name: 'type', type: "'canvas' | 'svg'", default: "'canvas'", description: 'Como é desenhado.' },
    { name: 'icon', type: 'string', default: "''", description: 'Imagem no centro.' },
    { name: 'iconSize', type: 'number | { width, height }', default: '40', description: 'Tamanho dela.' },
    { name: 'color', type: 'string', default: "''", description: 'Cor dos quadradinhos.' },
    { name: 'bgColor', type: 'string', default: "''", description: 'Fundo.' },
    { name: 'borderless', type: 'boolean', default: 'false', description: 'Sem borda.' },
    { name: 'statusRender', type: '(info) => TNode', default: '—', description: 'Véu próprio.' },
    { name: 'onRefresh', type: '() => void', default: '—', description: 'Pediu um código novo.' },
  ]),
}

export default doc
