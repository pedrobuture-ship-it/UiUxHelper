import { Loading, type LoadingProps } from 'tdesign-react'
import { jsx, line, propTable, raw, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const box = (
  <div style={{ width: 260, height: 120, padding: 12 }}>
    <b>Vendas do mês</b>
    <p>312 pedidos enviados e 9 a caminho.</p>
  </div>
)

const Demo = ({ values: v }: { values: Values }) => {
  const shared = {
    loading: v.loading as boolean,
    size: v.size as LoadingProps['size'],
    text: v.text ? 'Carregando…' : undefined,
    indicator: v.indicator as boolean,
    inheritColor: v.inherit as boolean,
  }
  return v.wrap ? (
    <Loading {...shared} showOverlay={v.overlay as boolean}>
      {box}
    </Loading>
  ) : (
    <span style={{ color: v.inherit ? 'var(--td-success-color)' : undefined }}>
      <Loading {...shared} />
    </span>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('loading', 'Carregando', true),
    bool('wrap', 'Sobre um bloco', true, { prop: false, hint: 'Envolve o conteúdo que está esperando.' }),
    choice('size', 'Tamanho', 'medium', [['small', 'P'], ['medium', 'M'], ['large', 'G']]),
    bool('text', 'Texto', false, { prop: 'text' }),
    bool('indicator', 'Desenho giratório', true, { prop: 'indicator' }),
    bool('overlay', 'Véu sobre o bloco', true, { prop: 'showOverlay' }),
    bool('inherit', 'Herdar a cor (solto)', false, { prop: 'inheritColor' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Loading avisa que <b>uma parte ou a tela toda está sendo processada</b>.</>}
      sections={[
        {
          title: 'Onde a espera acontece',
          good: { caption: 'No centro do bloco que está carregando.', node: <Loading text="Carregando…">{box}</Loading> },
          bad: { caption: 'Solto num canto: não se sabe o que falta chegar.', node: <div style={{ width: 260, height: 120 }}><Loading size="small" />{box}</div> },
        },
      ]}
      tips={['Esperas longas com andamento conhecido pedem Progress.', 'Na primeira carga de uma página, o Skeleton mostra a estrutura; não misture os dois.']}
    />
  ),
  code: (v) => {
    const attrs = [
      !v.loading && line('loading={false}', 'loading'),
      str('size', v.size, 'medium'),
      raw('text', v.text, 'text="Carregando…"'),
      raw('indicator', !v.indicator, 'indicator={false}'),
      raw('overlay', v.wrap && !v.overlay, 'showOverlay={false}'),
      raw('inherit', v.inherit, 'inheritColor'),
    ]
    return example({
      imports: ['Loading'],
      body: v.wrap ? jsx('Loading', attrs, [line('<div>Conteúdo do bloco</div>', 'wrap')]) : [line('// sozinho, sem envolver um bloco', 'wrap'), ...jsx('Loading', attrs)],
    })
  },
  props: propTable<LoadingProps>()([
    { name: 'loading', type: 'boolean', default: 'true', description: 'Liga e desliga.' },
    { name: 'size', type: 'string', default: "'medium'", description: "'small', 'medium', 'large' ou medida." },
    { name: 'text', type: 'TNode', default: '—', description: 'Frase junto do desenho.' },
    { name: 'indicator', type: 'TNode', default: 'true', description: 'Desenho; false esconde.' },
    { name: 'showOverlay', type: 'boolean', default: 'true', description: 'Véu sobre o conteúdo.' },
    { name: 'delay', type: 'number', default: '0', description: 'Espera antes de aparecer, para evitar piscadas.' },
    { name: 'fullscreen', type: 'boolean', default: 'false', description: 'Cobre a página inteira.' },
    { name: 'inheritColor', type: 'boolean', default: 'false', description: 'Usa a cor do texto em volta.' },
    { name: 'preventScrollThrough', type: 'boolean', default: 'true', description: 'Trava a rolagem em tela cheia.' },
  ]),
}

export default doc
