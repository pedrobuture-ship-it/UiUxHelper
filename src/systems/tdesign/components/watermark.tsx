import { Watermark, type WatermarkProps } from 'tdesign-react'
import { jsx, line, propTable, raw, str, text } from '../../code'
import { bool, choice, range, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { picture } from '../data'
import { example } from '../kit'

const page = (
  <div style={{ padding: 16, lineHeight: 1.7 }}>
    <b>Proposta comercial</b>
    <p style={{ margin: 0 }}>Valores válidos por 30 dias. Não repasse este documento sem autorização.</p>
    <p style={{ margin: 0 }}>Prazo de entrega: 5 dias úteis.</p>
  </div>
)

const Demo = ({ values: v }: { values: Values }) => {
  // A marca é desenhada num canvas, que não lê variáveis CSS: um cinza serve aos dois temas.
  const mark = v.image
    ? { url: picture('#d9e1ff', '#0052d9', 64, 40), isGrayscale: v.gray as boolean }
    : { text: String(v.content), fontColor: 'rgba(128, 128, 128, 0.35)' }
  return (
    <Watermark
      watermarkContent={mark}
      rotate={Number(v.rotate)}
      layout={v.layout as WatermarkProps['layout']}
      alpha={Number(v.alpha) / 100}
      x={Number(v.gap)}
      y={Number(v.gap) / 2}
      height={40}
      width={120}
      isRepeat={v.repeat as boolean}
      movable={v.movable as boolean}
      removable={false}
      style={{ width: 340, maxWidth: '100%', minHeight: 180, border: '1px solid var(--td-component-border)' }}
    >
      {page}
    </Watermark>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('content', 'Texto', 'Confidencial', { prop: 'watermarkContent' }),
    range('rotate', 'Inclinação', -22, [-90, 90, 1], { prop: 'rotate' }),
    range('alpha', 'Opacidade (%)', 100, [20, 100, 10], { prop: 'alpha' }),
    range('gap', 'Intervalo', 80, [20, 200, 20], { prop: 'x' }),
    choice('layout', 'Disposição', 'rectangular', [['rectangular', 'Grade'], ['hexagonal', 'Desencontrada']], { prop: 'layout' }),
    bool('repeat', 'Repetir', true, { prop: 'isRepeat' }),
    bool('movable', 'Em movimento', false, { prop: 'movable' }),
    bool('image', 'Com imagem', false, { prop: 'watermarkContent' }),
    bool('gray', 'Imagem em cinza', false, { prop: 'watermarkContent' }),
  ],
  Preview: ({ values }) => <Demo key={`${values.movable}-${values.image}-${values.repeat}`} values={values} />,
  Usage: () => (
    <Usage
      intro={<>Watermark <b>marca a autoria ou o sigilo</b> de um texto, imagem ou página, contra cópia indevida.</>}
      sections={[
        {
          title: 'Um estilo só',
          good: { caption: 'Uma marca leve, repetida.', node: <Watermark watermarkContent={{ text: 'Rascunho', fontColor: 'rgba(128, 128, 128, 0.35)' }} x={60} y={30} style={{ width: 240 }}>{page}</Watermark> },
          bad: { caption: 'Marcas diferentes no mesmo espaço atrapalham a leitura.', node: <Watermark watermarkContent={[{ text: 'RASCUNHO', fontSize: 24, fontWeight: 'bold', fontColor: 'rgba(213,73,65,0.35)' }, { text: 'não copiar', fontColor: 'rgba(0,82,217,0.4)' }]} x={10} y={5} style={{ width: 240 }}>{page}</Watermark> },
        },
      ]}
      tips={['Marca parada e repetida protege contra recorte; marca em movimento serve a imagens e vídeos.', 'Ela pode ir por cima ou por baixo do conteúdo, conforme o que precisa ficar legível.', 'Marca d’água desencoraja a cópia, mas não a impede.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Watermark'],
      body: jsx(
        'Watermark',
        [
          v.image ? line(`watermarkContent={{ url: '/imagens/marca.png'${v.gray ? ', isGrayscale: true' : ''} }}`, 'image') : line(`watermarkContent={{ text: ${JSON.stringify(v.content)} }}`, 'content'),
          raw('rotate', Number(v.rotate) !== -22, `rotate={${v.rotate}}`),
          raw('alpha', Number(v.alpha) !== 100, `alpha={${Number(v.alpha) / 100}}`),
          line(`x={${v.gap}}`, 'gap'),
          line(`y={${Number(v.gap) / 2}}`),
          str('layout', v.layout, 'rectangular'),
          raw('repeat', !v.repeat, 'isRepeat={false}'),
          raw('movable', v.movable, 'movable'),
          line('removable={false}'),
        ],
        [text('children', 'Conteúdo protegido.')],
      ),
    }),
  props: propTable<WatermarkProps>()([
    { name: 'watermarkContent', type: 'WatermarkText | WatermarkImage | array', default: '—', description: 'O texto ou a imagem da marca.' },
    { name: 'rotate', type: 'number', default: '-22', description: 'Inclinação em graus.' },
    { name: 'alpha', type: 'number', default: '1', description: 'Opacidade, de 0 a 1.' },
    { name: 'x', type: 'number', default: '—', description: 'Intervalo horizontal.' },
    { name: 'y', type: 'number', default: '—', description: 'Intervalo vertical.' },
    { name: 'width', type: 'number', default: '—', description: 'Largura de cada marca.' },
    { name: 'height', type: 'number', default: '—', description: 'Altura de cada marca.' },
    { name: 'layout', type: "'rectangular' | 'hexagonal'", default: "'rectangular'", description: 'Grade reta ou desencontrada.' },
    { name: 'isRepeat', type: 'boolean', default: 'true', description: 'Repete pela área.' },
    { name: 'movable', type: 'boolean', default: 'false', description: 'Muda de lugar.' },
    { name: 'moveInterval', type: 'number', default: '3000', description: 'Ritmo do movimento, em ms.' },
    { name: 'removable', type: 'boolean', default: 'false', description: 'Se falso, a marca é refeita caso a apaguem pelo inspetor.' },
  ]),
}

export default doc
