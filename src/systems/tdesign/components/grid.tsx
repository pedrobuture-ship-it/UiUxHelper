import { Col, Row, type ColProps, type RowProps } from 'tdesign-react'
import { jsx, line, num, propTable, str } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const block = (text: string) => <div className="td-block">{text}</div>

const doc: ComponentDoc = {
  controls: [
    range('span', 'Largura de cada coluna (de 12)', 3, [1, 12, 1], { prop: 'span', hint: 'A grade do TDesign tem 12 partes.' }),
    range('count', 'Colunas', 4, [1, 8, 1], { prop: false }),
    range('gutter', 'Respiro (px)', 16, [0, 48, 4]),
    range('offset', 'Recuo da primeira', 0, [0, 6, 1]),
    choice('justify', 'Horizontal', 'start', [['start', 'Início'], ['center', 'Meio'], ['end', 'Fim'], ['space-between', 'Entre'], ['space-around', 'Em volta']]),
    choice('align', 'Vertical', 'top', [['top', 'Topo'], ['middle', 'Meio'], ['bottom', 'Base']]),
    bool('responsive', 'Empilhar em telas estreitas', false, { prop: 'xs / md', hint: 'Os pontos de quebra valem pela largura da tela, não da janela.' }),
  ],
  Preview: ({ values: v }) => (
    <div className="td-full">
      <Row gutter={[Number(v.gutter), Number(v.gutter)]} justify={v.justify as RowProps['justify']} align={v.align as RowProps['align']}>
        {Array.from({ length: Number(v.count) }, (_, i) => (
          <Col key={i} {...(v.responsive ? { xs: 12, md: Number(v.span) } : { span: Number(v.span) })} offset={i === 0 ? Number(v.offset) : 0}>
            <div className="td-block" style={{ minHeight: i === 1 ? 72 : 40 }}>
              {v.span}/12
            </div>
          </Col>
        ))}
      </Row>
    </div>
  ),
  Usage: () => (
    <Usage
      intro={<>Row e Col distribuem <b>a área de conteúdo</b> em 12 colunas.</>}
      sections={[
        {
          title: 'Blocos começam e terminam em colunas',
          good: { caption: 'Três blocos iguais, de 4 colunas cada.', node: <Row gutter={8}><Col span={4}>{block('4')}</Col><Col span={4}>{block('4')}</Col><Col span={4}>{block('4')}</Col></Row> },
          bad: { caption: 'Blocos demais numa linha: a diretriz sugere até 4.', node: <Row gutter={4}>{Array.from({ length: 12 }, (_, i) => <Col key={i} span={1}>{block('1')}</Col>)}</Row> },
        },
      ]}
      tips={['A diretriz de leiaute usa base de 8px, respiro de 16px entre colunas e margem de 24px.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Col', 'Row'],
      body: jsx(
        'Row',
        [num('gutter', v.gutter, 0), str('justify', v.justify, 'start'), str('align', v.align, 'top')],
        Array.from({ length: Math.min(Number(v.count), 4) }, (_, i) =>
          line(
            `<Col ${v.responsive ? `xs={12} md={${v.span}}` : `span={${v.span}}`}${i === 0 && v.offset ? ` offset={${v.offset}}` : ''}>…</Col>`,
            i === 0 && v.offset ? 'offset' : v.responsive ? 'responsive' : i === Number(v.count) - 1 ? 'count' : 'span',
          ),
        ).concat(Number(v.count) > 4 ? [line(`{/* mais ${Number(v.count) - 4} */}`, 'count')] : []),
      ),
    }),
  props: propTable<RowProps & ColProps>()([
    { name: 'gutter', type: 'number | object | array', default: '0', description: 'Row: respiro entre colunas; um par define também o vertical.' },
    { name: 'justify', type: "'start' | 'center' | 'end' | 'space-around' | 'space-between'", default: "'start'", description: 'Row: alinhamento horizontal.' },
    { name: 'align', type: "'top' | 'middle' | 'bottom' | …", default: "'top'", description: 'Row: alinhamento vertical.' },
    { name: 'span', type: 'number', default: '—', description: 'Col: quantas das 12 partes ocupa.' },
    { name: 'offset', type: 'number', default: '0', description: 'Col: recuo à esquerda.' },
    { name: 'order', type: 'number', default: '0', description: 'Col: ordem.' },
    { name: 'flex', type: 'string | number', default: '—', description: 'Col: valor de flex, no lugar de span.' },
    { name: 'xs', type: 'number | object', default: '—', description: 'Col: abaixo de 768px.' },
    { name: 'sm', type: 'number | object', default: '—', description: 'Col: a partir de 768px.' },
    { name: 'md', type: 'number | object', default: '—', description: 'Col: a partir de 992px.' },
    { name: 'lg', type: 'number | object', default: '—', description: 'Col: a partir de 1200px.' },
  ]),
}

export default doc
