import { bool, choice } from '../controls'
import type { Values } from '../types'
import { on } from './kit'

/** Controles e propriedades comuns aos gráficos de eixos. */
export const chartControls = [
  choice('statusType', 'Situação', 'finished', [
    ['finished', 'Com dados', 'Carregado.'],
    ['loading', 'Carregando', 'Buscando os dados.'],
    ['error', 'Erro', 'Com botão para tentar de novo.'],
  ]),
  bool('empty', 'Sem dados', false, { prop: 'empty' }),
  bool('threshold', 'Linha de limite', false, { prop: 'series' }),
  bool('hideFilter', 'Sem filtro de séries'),
  bool('hideLegend', 'Sem legenda'),
]

export const chartProps = (v: Values) => ({
  statusType: v.statusType as 'finished' | 'loading' | 'error',
  loadingText: 'Carregando gráfico',
  errorText: 'Não foi possível carregar os dados.',
  recoveryText: 'Tentar de novo',
  empty: 'Sem dados no período.',
  noMatch: 'Nenhuma série selecionada.',
  hideFilter: v.hideFilter as boolean,
  hideLegend: v.hideLegend as boolean,
  height: 220,
})

export const chartCode = (v: Values) => [
  on('statusType', v.statusType !== 'finished', `  statusType="${v.statusType}"`),
  on('statusType', v.statusType === 'loading', '  loadingText="Carregando gráfico"'),
  on('statusType', v.statusType === 'error', '  errorText="Não foi possível carregar os dados."'),
  on('statusType', v.statusType === 'error', '  recoveryText="Tentar de novo"'),
  on('hideFilter', v.hideFilter, '  hideFilter'),
  on('hideLegend', v.hideLegend, '  hideLegend'),
  '  empty="Sem dados no período."',
]

export const chartDocs = [
  { name: 'series', type: 'ReadonlyArray<Series>', default: '[]', description: 'As séries de dados e linhas de limite.' },
  { name: 'xScaleType', type: "'linear' | 'log' | 'time' | 'categorical'", default: '—', description: 'Tipo do eixo X.' },
  { name: 'xTitle', type: 'string', default: '—', description: 'Título do eixo X.' },
  { name: 'yTitle', type: 'string', default: '—', description: 'Título do eixo Y.' },
  { name: 'xDomain', type: 'ReadonlyArray<T>', default: '—', description: 'Intervalo ou categorias do eixo X.' },
  { name: 'yDomain', type: '[number, number]', default: '—', description: 'Intervalo do eixo Y.' },
  { name: 'statusType', type: "'finished' | 'loading' | 'error'", default: "'finished'", description: 'Situação dos dados.' },
  { name: 'hideFilter', type: 'boolean', default: '—', description: 'Esconde o filtro de séries.' },
  { name: 'hideLegend', type: 'boolean', default: '—', description: 'Esconde a legenda.' },
  { name: 'fitHeight', type: 'boolean', default: '—', description: 'Ocupa a altura do contêiner.' },
  { name: 'height', type: 'number', default: '500', description: 'Altura da área do gráfico.' },
] as const
