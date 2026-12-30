import { Skeleton, type SkeletonProps } from 'tdesign-react'
import { jsx, line, propTable, raw, str } from '../../code'
import { bool, choice, select } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

// Linhas sob medida: imagem, título e duas linhas de texto.
const CUSTOM: SkeletonProps['rowCol'] = [{ type: 'rect', height: '80px' }, { width: '60%' }, { width: '100%' }, { width: '80%' }]

const Demo = ({ values: v }: { values: Values }) => (
  <div className="td-field">
    <Skeleton
      animation={v.animation as SkeletonProps['animation']}
      loading={v.loading as boolean}
      theme={v.custom ? undefined : (v.theme as SkeletonProps['theme'])}
      rowCol={v.custom ? CUSTOM : undefined}
    >
      <b>Relatório de março</b>
      <p style={{ margin: '4px 0 0' }}>312 pedidos enviados e 9 a caminho.</p>
    </Skeleton>
  </div>
)

const doc: ComponentDoc = {
  controls: [
    select('theme', 'Molde', 'text', [['text', 'Texto'], ['paragraph', 'Parágrafo'], ['avatar', 'Avatar'], ['avatar-text', 'Avatar e texto'], ['tab', 'Abas'], ['article', 'Artigo']], { prop: 'theme' }),
    choice('animation', 'Animação', 'gradient', [['none', 'Nenhuma'], ['gradient', 'Brilho'], ['flashed', 'Pisca']], { prop: 'animation' }),
    bool('custom', 'Molde sob medida', false, { prop: 'rowCol' }),
    bool('loading', 'Carregando', true),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Skeleton <b>adianta o desenho da página</b> enquanto o conteúdo não chega.</>}
      sections={[
        {
          title: 'Parecido com o que vem',
          good: { caption: 'Imagem, título e texto nos lugares certos.', node: <div className="td-field"><Skeleton rowCol={CUSTOM} animation="none"><span /></Skeleton></div> },
          bad: { caption: 'Esqueleto e giro juntos: não se sabe se é a página ou o dado.', node: <div className="td-field" style={{ textAlign: 'center' }}><Skeleton theme="paragraph"><span /></Skeleton><span className="t-loading">Carregando…</span></div> },
        },
      ]}
      tips={['Simplifique: junte detalhes e deixe de fora o que não ajuda a reconhecer a estrutura.', 'Cada tela merece o seu molde; não repita o mesmo em todas.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Skeleton'],
      body: jsx(
        'Skeleton',
        [
          v.custom ? line("rowCol={[{ type: 'rect', height: '80px' }, { width: '60%' }, { width: '100%' }]}", 'custom') : str('theme', v.theme, 'text'),
          str('animation', v.animation, 'none'),
          raw('loading', !v.loading, 'loading={false}'),
        ],
        [line('<p>Conteúdo carregado.</p>', 'loading')],
      ),
    }),
  props: propTable<SkeletonProps>()([
    { name: 'loading', type: 'boolean', default: 'true', description: 'Mostra o molde ou o conteúdo.' },
    { name: 'theme', type: "'text' | 'avatar' | 'paragraph' | 'avatar-text' | 'tab' | 'article'", default: "'text'", description: 'Molde pronto.' },
    { name: 'rowCol', type: 'SkeletonRowCol', default: '—', description: 'Linhas e colunas sob medida.' },
    { name: 'animation', type: "'gradient' | 'flashed' | 'none'", default: "'none'", description: 'Movimento.' },
    { name: 'delay', type: 'number', default: '0', description: 'Espera antes de aparecer.' },
    { name: 'children', type: 'TNode', default: '—', description: 'O conteúdo de verdade.' },
  ]),
}

export default doc
