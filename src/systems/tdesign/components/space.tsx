import { Button, Space, type SpaceProps } from 'tdesign-react'
import { flag, jsx, line, propTable, raw, str } from '../../code'
import { bool, choice, range, select } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    choice('direction', 'Direção', 'horizontal', [['horizontal', 'Linha'], ['vertical', 'Coluna']]),
    choice('size', 'Espaço', 'medium', [['small', 'P', '8px.'], ['medium', 'M', '16px.'], ['large', 'G', '24px.'], ['custom', 'Livre', 'Um número em pixels.']]),
    range('px', 'Espaço livre (px)', 12, [0, 48, 2], { prop: 'size', hint: 'Vale quando o espaço é "Livre".' }),
    select('align', 'Alinhamento cruzado', '', [['', 'Automático'], ['start', 'Início'], ['center', 'Meio'], ['end', 'Fim'], ['baseline', 'Linha de base']]),
    range('count', 'Itens', 4, [2, 10, 1], { prop: false }),
    bool('breakLine', 'Quebrar linha', false),
    bool('separator', 'Separador', false, { prop: 'separator' }),
  ],
  Preview: ({ values: v }) => (
    <div className="td-wide" style={{ overflow: 'auto' }}>
      <Space
        direction={v.direction as SpaceProps['direction']}
        size={v.size === 'custom' ? Number(v.px) : (v.size as SpaceProps['size'])}
        align={(v.align || undefined) as SpaceProps['align']}
        breakLine={v.breakLine as boolean}
        separator={v.separator ? <span aria-hidden>/</span> : undefined}
      >
        {Array.from({ length: Number(v.count) }, (_, i) => (
          <Button key={i} variant="outline" size={i === 1 ? 'large' : 'medium'}>
            Item {i + 1}
          </Button>
        ))}
      </Space>
    </div>
  ),
  Usage: () => (
    <Usage
      intro={<>Space põe <b>o mesmo intervalo</b> entre elementos vizinhos.</>}
      sections={[
        {
          title: 'Intervalo do sistema',
          good: { caption: 'Os botões ficam separados e alinhados.', node: <Space><Button theme="primary">Salvar</Button><Button variant="outline">Cancelar</Button></Space> },
          bad: { caption: 'Colados, parecem um controle só.', node: <span><Button theme="primary">Salvar</Button><Button variant="outline">Cancelar</Button></span> },
        },
      ]}
      tips={['Para dividir a página em colunas, use Row e Col.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'Space'],
      body: jsx(
        'Space',
        [
          str('direction', v.direction, 'horizontal'),
          v.size === 'custom' ? { key: 'px', text: `size={${v.px}}` } : str('size', v.size, 'medium'),
          str('align', v.align, ''),
          flag('breakLine', v.breakLine),
          raw('separator', v.separator, 'separator="/"'),
        ],
        [line('<Button variant="outline">Item 1</Button>'), line('<Button variant="outline">Item 2</Button>'), line(`{/* … até ${v.count} */}`, 'count')],
      ),
    }),
  props: propTable<SpaceProps>()([
    { name: 'direction', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Direção.' },
    { name: 'size', type: "'small' | 'medium' | 'large' | number | [h, v]", default: "'medium'", description: 'Intervalo (8, 16 ou 24px).' },
    { name: 'align', type: "'start' | 'center' | 'end' | 'baseline'", default: '—', description: 'Alinhamento no outro eixo.' },
    { name: 'breakLine', type: 'boolean', default: 'false', description: 'Deixa os itens quebrarem em linhas.' },
    { name: 'separator', type: 'TNode', default: '—', description: 'Algo entre os itens.' },
  ]),
}

export default doc
