import { QRCode, type QRCodeProps } from 'antd'
import { flag, jsx, line, num, propTable, str } from '../../code'
import { bool, choice, range, select, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { avatarArt } from '../art'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    txt('value', 'Conteúdo', 'https://example.com/pedido/2026-014'),
    range('size', 'Tamanho (px)', 160, [96, 240, 8]),
    choice('type', 'Desenho', 'canvas', [['canvas', 'Canvas'], ['svg', 'SVG', 'Não perde nitidez ao ampliar.']]),
    choice('errorLevel', 'Correção de erro', 'M', [
      ['L', 'L', 'Recupera cerca de 7%.'],
      ['M', 'M', 'Cerca de 15%.'],
      ['Q', 'Q', 'Cerca de 25%.'],
      ['H', 'H', 'Cerca de 30%; use com logotipo no meio.'],
    ]),
    select('status', 'Situação', 'active', [['active', 'Ativo'], ['loading', 'Carregando'], ['expired', 'Expirado'], ['scanned', 'Lido']]),
    bool('icon', 'Imagem no centro'),
    bool('bordered', 'Moldura', true),
  ],
  Preview: ({ values: v }) => (
    <QRCode
      value={String(v.value) || '-'}
      size={Number(v.size)}
      type={v.type as QRCodeProps['type']}
      errorLevel={v.errorLevel as QRCodeProps['errorLevel']}
      status={v.status as QRCodeProps['status']}
      icon={v.icon ? avatarArt : undefined}
      bordered={v.bordered as boolean}
      onRefresh={() => undefined}
      // O código precisa de contraste para ser lido: fundo claro nos dois temas.
      color="#000000"
      bgColor="#ffffff"
      marginSize={2}
    />
  ),
  Usage: () => (
    <Usage
      intro={<>Transforma um texto, quase sempre um endereço, em código QR para ler com o celular.</>}
      sections={[
        {
          title: 'Há outro caminho?',
          good: { caption: 'Código e, ao lado, o mesmo endereço como link.', node: <span className="row"><QRCode value="https://example.com" size={80} color="#000000" bgColor="#ffffff" marginSize={2} /> example.com</span> },
          bad: { caption: 'Só o código, numa página que se abre no próprio celular.', node: <QRCode value="https://example.com" size={80} color="#000000" bgColor="#ffffff" marginSize={2} /> },
        },
      ]}
      tips={['Texto longo deixa os módulos miúdos: aumente o tamanho ou encurte o endereço.', 'Mantenha escuro sobre claro, também no tema escuro.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['QRCode'],
      body: jsx('QRCode', [
        str('value', String(v.value) || '-', ''),
        num('size', v.size, 160),
        str('type', v.type, 'canvas'),
        str('errorLevel', v.errorLevel, 'M'),
        str('status', v.status, 'active'),
        v.status === 'expired' && line('onRefresh={() => {}}', 'status'),
        !!v.icon && { key: 'icon', text: 'icon="/marca.png"' },
        !v.bordered && { key: 'bordered', text: 'bordered={false}' },
        line('color="#000000"'),
        line('bgColor="#ffffff"'),
        line('marginSize={2}'),
      ]),
    }),
  props: propTable<QRCodeProps>()([
    { name: 'value', type: 'string | string[]', default: '—', description: 'O que o código carrega.' },
    { name: 'size', type: 'number', default: '160', description: 'Lado em px.' },
    { name: 'type', type: "'canvas' | 'svg'", default: "'canvas'", description: 'Como é desenhado.' },
    { name: 'errorLevel', type: "'L' | 'M' | 'Q' | 'H'", default: "'M'", description: 'Tolerância a sujeira.' },
    { name: 'status', type: "'active' | 'expired' | 'loading' | 'scanned'", default: "'active'", description: 'Situação.' },
    { name: 'icon', type: 'string', default: '—', description: 'Endereço de imagem no centro.' },
    { name: 'color', type: 'string', default: "'#000'", description: 'Cor dos módulos.' },
    { name: 'bgColor', type: 'string', default: "'transparent'", description: 'Cor do fundo.' },
    { name: 'bordered', type: 'boolean', default: 'true', description: 'Moldura.' },
    { name: 'onRefresh', type: '() => void', default: '—', description: 'Pedido de novo código.' },
  ]),
}

export default doc
