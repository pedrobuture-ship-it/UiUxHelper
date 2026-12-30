import { Col, Row, type ColProps, type RowProps } from 'antd'
import { bool, choice, range, select } from '../../controls'
import { flag, jsx, line, propTable, str } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const splits = { iguais: [8, 8, 8], lateral: [6, 18], metades: [12, 12], quartos: [6, 6, 6, 6], sobra: [6, 6, 6] }
type Split = keyof typeof splits

const block = (label: string, height = 40) => (
  <div className="an-block" style={{ minHeight: height }}>
    {label}
  </div>
)

const colProps = (v: Values, span: number, i: number): ColProps =>
  v.responsive ? { xs: 24, sm: 12, md: span } : { span, offset: i === 0 && v.offset ? Number(v.offset) : undefined }

const doc: ComponentDoc = {
  controls: [
    select(
      'split',
      'Divisão',
      'iguais',
      [
        ['iguais', '8 · 8 · 8'],
        ['lateral', '6 · 18'],
        ['metades', '12 · 12'],
        ['quartos', '6 · 6 · 6 · 6'],
        ['sobra', '6 · 6 · 6 (sobra espaço)', 'Com sobra dá para ver o efeito de justify.'],
      ],
      { prop: 'span', hint: 'Cada linha tem 24 colunas.' },
    ),
    range('gutter', 'Vão entre colunas', 16, [0, 48, 8], { hint: 'O guia recomenda múltiplos de 8.' }),
    select('justify', 'Distribuição', 'start', [
      ['start', 'Início'],
      ['center', 'Centro'],
      ['end', 'Fim'],
      ['space-between', 'Espaço entre'],
      ['space-around', 'Espaço ao redor'],
      ['space-evenly', 'Espaço igual'],
    ]),
    choice('align', 'Alinhamento vertical', 'top', [
      ['top', 'Topo'],
      ['middle', 'Meio'],
      ['bottom', 'Base'],
      ['stretch', 'Esticado'],
    ]),
    range('offset', 'Recuo da primeira', 0, [0, 6, 1], { prop: 'offset' }),
    bool('responsive', 'Responsivo', false, { prop: 'xs / sm / md', hint: 'Os cortes seguem a largura da tela, não a da janela.' }),
  ],
  Preview: ({ values: v }) => (
    <Row className="an-wide" gutter={[Number(v.gutter), 8]} justify={v.justify as RowProps['justify']} align={v.align as RowProps['align']}>
      {splits[v.split as Split].map((span, i) => (
        <Col key={i} {...colProps(v, span, i)}>
          {block(`col-${span}`, i === 1 ? 64 : 40)}
        </Col>
      ))}
    </Row>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          A grade do antd divide a largura em <b>24 colunas</b>. <code>Row</code> forma a linha e <code>Col</code> ocupa uma parte
          dela; o que passa de 24 desce para a linha de baixo.
        </>
      }
      sections={[
        {
          title: 'Quantas caixas',
          good: {
            caption: 'Poucas colunas por linha, com conteúdo respirando.',
            node: (
              <Row gutter={8}>
                <Col span={12}>{block('Vendas')}</Col>
                <Col span={12}>{block('Estoque')}</Col>
              </Row>
            ),
          },
          bad: {
            caption: 'O guia sugere no máximo quatro caixas na horizontal.',
            node: (
              <Row gutter={8}>
                {['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'].map((c) => (
                  <Col key={c} span={3}>
                    {block(c)}
                  </Col>
                ))}
              </Row>
            ),
          },
        },
      ]}
      tips={['Coloque o conteúdo dentro de Col, e apenas Col dentro de Row.', 'Para vão vertical, passe gutter={[horizontal, vertical]}.']}
    />
  ),
  code: (v) => {
    const cols = splits[v.split as Split].map((span, i) =>
      v.responsive
        ? line(`<Col xs={24} sm={12} md={${span}}>col-${span}</Col>`, 'responsive')
        : line(`<Col span={${span}}${i === 0 && v.offset ? ` offset={${v.offset}}` : ''}>col-${span}</Col>`, i === 0 && v.offset ? 'offset' : 'split'),
    )
    return example({
      imports: ['Col', 'Row'],
      body: jsx(
        'Row',
        [
          { key: 'gutter', text: `gutter={[${v.gutter}, 8]}` },
          str('justify', v.justify, 'start'),
          str('align', v.align, 'stretch'),
        ],
        cols,
      ),
    })
  },
  props: propTable<ColProps & RowProps>()([
    { name: 'gutter', type: 'number | string | objeto | [h, v]', default: '0', description: 'Row: vão entre as colunas.' },
    { name: 'justify', type: "'start' | 'center' | 'end' | 'space-…'", default: "'start'", description: 'Row: distribuição horizontal.' },
    { name: 'align', type: "'top' | 'middle' | 'bottom' | 'stretch'", default: "'stretch'", description: 'Row: alinhamento vertical.' },
    { name: 'wrap', type: 'boolean', default: 'true', description: 'Row: quebra para a linha de baixo.' },
    { name: 'span', type: 'number', default: '—', description: 'Col: quantas das 24 colunas ocupa.' },
    { name: 'offset', type: 'number', default: '0', description: 'Col: colunas vazias antes.' },
    { name: 'order', type: 'number', default: '0', description: 'Col: ordem de exibição.' },
    { name: 'flex', type: 'string | number', default: '—', description: 'Col: largura no modelo flex.' },
    { name: 'xs', type: 'number | objeto', default: '—', description: 'Col: abaixo de 576px (e base).' },
    { name: 'sm', type: 'number | objeto', default: '—', description: 'Col: a partir de 576px.' },
    { name: 'md', type: 'number | objeto', default: '—', description: 'Col: a partir de 768px.' },
    { name: 'lg', type: 'number | objeto', default: '—', description: 'Col: a partir de 992px.' },
    { name: 'xl', type: 'number | objeto', default: '—', description: 'Col: a partir de 1200px.' },
  ]),
}

export default doc
