import PieChart, { type PieChartProps } from '@cloudscape-design/components/pie-chart'
import { line, propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on } from '../kit'

type Segment = { title: string; value: number }

const segments: Segment[] = [
  { title: 'Processadas', value: 68 },
  { title: 'Na fila', value: 24 },
  { title: 'Com erro', value: 8 },
]

function Demo({ values }: { values: Values }) {
  const donut = values.variant === 'donut'
  return (
    <div className="cs-wide">
      <PieChart<Segment>
        data={values.empty ? [] : values.many ? [...segments, ...['Sul', 'Leste', 'Europa', 'Testes', 'Outras'].map((title) => ({ title, value: 6 }))] : segments}
        variant={values.variant as PieChartProps['variant']}
        size={values.size as PieChartProps['size']}
        statusType={values.statusType as PieChartProps['statusType']}
        hideFilter={values.hideFilter as boolean}
        hideLegend={values.hideLegend as boolean}
        innerMetricValue={donut ? '100' : undefined}
        innerMetricDescription={donut ? 'mensagens' : undefined}
        loadingText="Carregando gráfico"
        errorText="Não foi possível carregar os dados."
        recoveryText="Tentar de novo"
        empty="Sem dados no período."
        noMatch="Nenhuma parte selecionada."
        ariaLabel="Situação das mensagens"
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('variant', 'Forma', 'donut', [
      ['pie', 'Pizza', 'Disco cheio.'],
      ['donut', 'Rosca', 'Com o total no meio.'],
    ]),
    choice('size', 'Tamanho', 'medium', [
      ['small', 'Pequeno', 'Para painéis.'],
      ['medium', 'Médio', 'O padrão.'],
      ['large', 'Grande', 'Como destaque.'],
    ]),
    choice('statusType', 'Situação', 'finished', [
      ['finished', 'Com dados', 'Carregado.'],
      ['loading', 'Carregando', 'Buscando.'],
      ['error', 'Erro', 'Falhou.'],
    ]),
    bool('empty', 'Sem dados', false, { prop: 'data' }),
    bool('hideFilter', 'Sem filtro'),
    bool('hideLegend', 'Sem legenda'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Proporção das <b>partes de um todo</b>. Esta é a versão clássica (legacy) do pacote de componentes; a nova depende do
          Highcharts, de licença comercial, e não faz parte desta vitrine.
        </>
      }
      sections={[
        {
          title: 'Quantas partes',
          good: { caption: 'Até cinco fatias.', node: <Demo values={{ variant: 'donut', size: 'small', statusType: 'finished', hideFilter: true }} /> },
          bad: { caption: 'Muitas fatias pequenas ficam ilegíveis.', node: <Demo values={{ variant: 'pie', size: 'small', statusType: 'finished', hideFilter: true, many: true }} /> },
        },
      ]}
      tips={['Mantenha a ordem das cores da paleta na ordem das fatias.', 'Para comparar valores próximos, um Bar chart é mais claro.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['PieChart'],
      body: [
        '<PieChart',
        '  ariaLabel="Situação das mensagens"',
        v.empty ? line('  data={[]}', 'empty') : "  data={[{ title: 'Processadas', value: 68 }, { title: 'Na fila', value: 24 }, { title: 'Com erro', value: 8 }]}",
        on('variant', v.variant !== 'pie', `  variant="${v.variant}"`),
        on('variant', v.variant === 'donut', '  innerMetricValue="100"'),
        on('variant', v.variant === 'donut', '  innerMetricDescription="mensagens"'),
        on('size', v.size !== 'medium', `  size="${v.size}"`),
        on('statusType', v.statusType !== 'finished', `  statusType="${v.statusType}"`),
        on('hideFilter', v.hideFilter, '  hideFilter'),
        on('hideLegend', v.hideLegend, '  hideLegend'),
        '  empty="Sem dados no período."',
        '/>',
      ],
    }),
  props: propTable<PieChartProps<Segment>>()([
    { name: 'data', type: 'ReadonlyArray<{ title; value; color }>', default: '—', description: 'As partes.' },
    { name: 'variant', type: "'pie' | 'donut'", default: "'pie'", description: 'Forma.' },
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", description: 'Tamanho.' },
    { name: 'innerMetricValue', type: 'string', default: '—', description: 'Número no centro da rosca.' },
    { name: 'innerMetricDescription', type: 'string', default: '—', description: 'Legenda do número.' },
    { name: 'statusType', type: "'finished' | 'loading' | 'error'", default: "'finished'", description: 'Situação dos dados.' },
    { name: 'hideTitles', type: 'boolean', default: 'false', description: 'Sem títulos nas fatias.' },
    { name: 'hideDescriptions', type: 'boolean', default: 'false', description: 'Sem descrições nas fatias.' },
    { name: 'hideLegend', type: 'boolean', default: 'false', description: 'Sem legenda.' },
    { name: 'hideFilter', type: 'boolean', default: 'false', description: 'Sem filtro.' },
    { name: 'segmentDescription', type: '(datum, sum) => string', default: '—', description: 'Texto sob o título de cada fatia.' },
  ]),
}

export default doc
