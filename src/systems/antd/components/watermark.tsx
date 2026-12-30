import { Watermark, theme, type WatermarkProps } from 'antd'
import { jsx, line, num, propTable } from '../../code'
import { range, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lines } from '../kit'

function Demo({ values: v }: { values: Values }) {
  const { token } = theme.useToken()
  return (
    <Watermark
      className="an-wide"
      content={String(v.second) ? [String(v.content), String(v.second)] : String(v.content)}
      rotate={Number(v.rotate)}
      gap={[Number(v.gap), Number(v.gap)]}
      // A cor padrão é preta translúcida, que some no tema escuro: aqui ela vem do token.
      font={{ fontSize: Number(v.fontSize), color: token.colorFill }}
    >
      <div style={{ height: 230, padding: 16, border: `1px solid ${token.colorBorderSecondary}`, borderRadius: token.borderRadiusLG }}>
        Relatório interno de estoque. A marca fica por cima do conteúdo e não atrapalha a leitura.
      </div>
    </Watermark>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('content', 'Texto', 'Confidencial'),
    txt('second', 'Segunda linha', '', { prop: 'content' }),
    range('rotate', 'Giro (graus)', -22, [-90, 90, 1]),
    range('gap', 'Espaço (px)', 60, [20, 200, 10]),
    range('fontSize', 'Letra (px)', 16, [10, 32, 1], { prop: 'font.fontSize' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Repete um texto ou imagem sobre o conteúdo, para identificar origem ou desestimular cópia.</>}
      sections={[
        {
          title: 'O que esperar',
          good: { caption: 'Marcar documentos internos com o nome de quem abriu.', node: <p>"Confidencial · Ana Lima"</p> },
          bad: { caption: 'Não é proteção: quem controla o navegador consegue remover.', node: <p>Segredo "protegido" só pela marca</p> },
        },
      ]}
      tips={['No tema escuro, troque font.color.', 'O container fica com overflow hidden.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Watermark'],
      body: jsx(
        'Watermark',
        [
          line(String(v.second) ? `content={[${JSON.stringify(String(v.content))}, ${JSON.stringify(String(v.second))}]}` : `content={${JSON.stringify(String(v.content))}}`, 'content'),
          num('rotate', v.rotate, -22),
          line(`gap={[${v.gap}, ${v.gap}]}`, 'gap'),
          line(`font={{ fontSize: ${v.fontSize} }}`, 'fontSize'),
        ],
        lines('<div style={{ height: 230 }}>Relatório interno de estoque.</div>'),
      ),
    }),
  props: propTable<WatermarkProps>()([
    { name: 'content', type: 'string | string[]', default: '—', description: 'Texto, em uma ou mais linhas.' },
    { name: 'image', type: 'string', default: '—', description: 'Imagem no lugar do texto.' },
    { name: 'rotate', type: 'number', default: '-22', description: 'Giro em graus.' },
    { name: 'gap', type: '[number, number]', default: '[100, 100]', description: 'Distância entre marcas.' },
    { name: 'offset', type: '[number, number]', default: 'metade do gap', description: 'Deslocamento inicial.' },
    { name: 'font', type: '{ color, fontSize, fontWeight, fontFamily }', default: '—', description: 'Letra.' },
    { name: 'zIndex', type: 'number', default: '999', description: 'Camada.' },
    { name: 'inherit', type: 'boolean', default: 'true', description: 'Vale também em Modal e Drawer.' },
  ]),
}

export default doc
