import { Card, Spin, type SpinProps } from 'antd'
import { jsx, num, propTable, str } from '../../code'
import { bool, choice, range, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, lines, plainSizeControl } from '../kit'

const doc: ComponentDoc = {
  controls: [
    choice('mode', 'Uso', 'alone', [['alone', 'Sozinho'], ['wrap', 'Sobre o conteúdo']], { prop: 'children' }),
    plainSizeControl(),
    bool('spinning', 'Girando', true),
    txt('description', 'Texto', 'Carregando…'),
    choice('percent', 'Progresso', '', [['', 'Sem'], ['60', '60%'], ['auto', 'Automático', 'Anda sozinho sem prometer quanto falta.']]),
    range('delay', 'Atraso (ms)', 0, [0, 1000, 100], { hint: 'Evita o piscar em cargas rápidas.' }),
  ],
  Preview: ({ values: v }) => {
    const spin: SpinProps = {
      size: v.size as SpinProps['size'],
      spinning: v.spinning as boolean,
      description: String(v.description) || undefined,
      percent: v.percent === 'auto' ? 'auto' : v.percent ? Number(v.percent) : undefined,
      delay: Number(v.delay),
    }
    const key = `${v.mode}-${v.delay}`
    if (v.mode === 'wrap') {
      return (
        <Spin key={key} {...spin}>
          <Card title="Vendas do dia" style={{ width: 300 }}>
            38 pedidos, R$ 4.210,00.
          </Card>
        </Spin>
      )
    }
    // Sozinho, o texto só aparece quando o Spin envolve uma área.
    return (
      <Spin key={key} {...spin}>
        <div style={{ width: 160, height: 90 }} />
      </Spin>
    )
  },
  Usage: () => (
    <Usage
      intro={<>Sinal de que uma parte da página está <b>esperando</b> dados ou processando.</>}
      sections={[
        {
          title: 'Onde colocar',
          good: { caption: 'Sobre a área que está carregando.', node: <Spin><Card size="small">Tabela</Card></Spin> },
          bad: { caption: 'Cobrir a tela toda por causa de um pedaço.', node: <p>A página inteira bloqueada</p> },
        },
      ]}
      tips={['Na primeira carga, Skeleton costuma ser melhor.', 'Botão tem a própria prop loading.']}
    />
  ),
  code: (v) => {
    const attrs = [
      str('size', v.size, 'medium'),
      !v.spinning && { key: 'spinning', text: 'spinning={false}' },
      str('description', v.description, ''),
      !!v.percent && { key: 'percent', text: v.percent === 'auto' ? 'percent="auto"' : `percent={${v.percent}}` },
      num('delay', v.delay, 0),
    ]
    return example({
      imports: ['Spin'],
      body: jsx('Spin', attrs, v.mode === 'wrap' ? lines(['<div>38 pedidos, R$ 4.210,00.</div>', 'mode']) : lines(['<div style={{ width: 160, height: 90 }} />', 'mode'])),
    })
  },
  props: propTable<SpinProps>()([
    { name: 'spinning', type: 'boolean', default: 'true', description: 'Visível.' },
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", description: 'Tamanho.' },
    { name: 'description', type: 'ReactNode', default: '—', description: 'Texto, quando envolve conteúdo.' },
    { name: 'delay', type: 'number', default: '—', description: 'Espera antes de aparecer (ms).' },
    { name: 'percent', type: "number | 'auto'", default: '—', description: 'Progresso.' },
    { name: 'fullscreen', type: 'boolean', default: 'false', description: 'Cobre a tela inteira.' },
    { name: 'indicator', type: 'ReactNode', default: '—', description: 'Indicador próprio.' },
  ]),
}

export default doc
