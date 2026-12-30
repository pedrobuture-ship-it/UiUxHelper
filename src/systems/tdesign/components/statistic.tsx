import { Statistic, type StatisticProps } from 'tdesign-react'
import { ArrowTriangleUpFilledIcon } from 'tdesign-icons-react'
import { flag, jsx, line, propTable, raw, str } from '../../code'
import { bool, choice, range, select } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons } from '../kit'

const Demo = ({ values: v }: { values: Values }) => (
  <Statistic
    key={`${v.animate}-${v.value}`}
    title={v.title ? 'Vendas do mês' : undefined}
    value={Number(v.value)}
    decimalPlaces={Number(v.decimals)}
    color={v.color === 'default' ? undefined : (v.color as StatisticProps['color'])}
    trend={v.trend === 'none' ? undefined : (v.trend as StatisticProps['trend'])}
    trendPlacement={v.placement as StatisticProps['trendPlacement']}
    unit={v.unit ? 'pedidos' : undefined}
    prefix={v.prefix ? <ArrowTriangleUpFilledIcon /> : undefined}
    extra={v.extra ? 'Atualizado há 5 minutos' : undefined}
    animation={v.animate ? { duration: 800, valueFrom: 0 } : undefined}
    animationStart={v.animate as boolean}
    loading={v.loading as boolean}
  />
)

const doc: ComponentDoc = {
  controls: [
    range('value', 'Valor', 12480, [0, 100000, 20], { prop: 'value' }),
    range('decimals', 'Casas decimais', 0, [0, 3, 1], { prop: 'decimalPlaces' }),
    select('color', 'Cor', 'default', [['default', 'Texto'], ['blue', 'Azul'], ['green', 'Verde'], ['orange', 'Laranja'], ['red', 'Vermelho']], { prop: 'color' }),
    choice('trend', 'Tendência', 'none', [['none', 'Nenhuma'], ['increase', 'Alta'], ['decrease', 'Queda']], { prop: 'trend' }),
    choice('placement', 'Seta', 'left', [['left', 'Antes'], ['right', 'Depois']], { prop: 'trendPlacement' }),
    bool('title', 'Título', true, { prop: 'title' }),
    bool('unit', 'Unidade', false, { prop: 'unit' }),
    bool('prefix', 'Ícone antes', false, { prop: 'prefix' }),
    bool('extra', 'Texto extra', false, { prop: 'extra' }),
    bool('animate', 'Contar ao entrar', false, { prop: 'animation' }),
    bool('loading', 'Carregando'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Statistic <b>destaca um número</b> que a pessoa precisa ler de longe, como num painel.</>}
      sections={[
        {
          title: 'Número com nome e unidade',
          good: { caption: 'Sabe-se o que é e em que medida.', node: <Statistic title="Tempo médio de entrega" value={3} unit="dias" /> },
          bad: { caption: 'Um número solto não informa nada.', node: <Statistic value={3} /> },
        },
      ]}
      tips={['Não dependa só da cor para dizer se subiu ou caiu: use a seta ou o texto.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Statistic'],
      extraImports: [icons(!!v.prefix && 'ArrowTriangleUpFilledIcon')],
      body: jsx('Statistic', [
        raw('title', v.title, 'title="Vendas do mês"'),
        line(`value={${v.value}}`, 'value'),
        raw('decimals', Number(v.decimals) > 0, `decimalPlaces={${v.decimals}}`),
        str('color', v.color, 'default'),
        str('trend', v.trend, 'none'),
        str('placement', v.placement, 'left', 'trendPlacement'),
        raw('unit', v.unit, 'unit="pedidos"'),
        raw('prefix', v.prefix, 'prefix={<ArrowTriangleUpFilledIcon />}'),
        raw('extra', v.extra, 'extra="Atualizado há 5 minutos"'),
        raw('animate', v.animate, 'animation={{ duration: 800, valueFrom: 0 }}'),
        raw('animate', v.animate, 'animationStart'),
        flag('loading', v.loading),
      ]),
    }),
  props: propTable<StatisticProps>()([
    { name: 'value', type: 'number', default: '—', description: 'O número.' },
    { name: 'title', type: 'TNode', default: '—', description: 'O que ele mede.' },
    { name: 'unit', type: 'TNode', default: '—', description: 'Unidade.' },
    { name: 'decimalPlaces', type: 'number', default: '—', description: 'Casas decimais.' },
    { name: 'separator', type: 'string', default: "','", description: 'Separador de milhar.' },
    { name: 'format', type: '(value) => number', default: '—', description: 'Ajusta o valor antes de mostrar.' },
    { name: 'color', type: "'black' | 'blue' | 'red' | 'orange' | 'green' | string", default: "''", description: 'Cor do número.' },
    { name: 'trend', type: "'increase' | 'decrease'", default: '—', description: 'Seta de tendência.' },
    { name: 'trendPlacement', type: "'left' | 'right'", default: "'left'", description: 'Lado da seta.' },
    { name: 'prefix', type: 'TNode', default: '—', description: 'Antes do número.' },
    { name: 'suffix', type: 'TNode', default: '—', description: 'Depois do número.' },
    { name: 'extra', type: 'TNode', default: '—', description: 'Abaixo do número.' },
    { name: 'animation', type: '{ duration, valueFrom }', default: '—', description: 'Contagem animada.' },
    { name: 'animationStart', type: 'boolean', default: 'false', description: 'Dispara a contagem.' },
    { name: 'loading', type: 'boolean', default: 'false', description: 'Esqueleto de espera.' },
  ]),
}

export default doc
