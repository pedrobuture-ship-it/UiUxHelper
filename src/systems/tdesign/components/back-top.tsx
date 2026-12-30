import { BackTop, type BackTopProps } from 'tdesign-react'
import { useState } from 'react'
import { jsx, line, num, propTable, str } from '../../code'
import { choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const rows = Array.from({ length: 24 }, (_, i) => i + 1)

function Demo({ values: v }: { values: Values }) {
  // Em estado, e não em ref: o BackTop só enxerga a área se ela já existir quando ele é desenhado.
  const [scroll, setScroll] = useState<HTMLDivElement | null>(null)
  return (
    // contain (.td-box) prende o botão, que é position: fixed, dentro da caixa.
    <div className="td-box">
      <div ref={setScroll} style={{ height: '100%', overflow: 'auto', padding: '0 12px' }} tabIndex={0} aria-label="Lista longa">
        {rows.map((n) => (
          <p key={n}>Registro {n}</p>
        ))}
      </div>
      {scroll && (
        <BackTop
          key={`${v.visible}`}
          theme={v.theme as BackTopProps['theme']}
          shape={v.shape as BackTopProps['shape']}
          size={v.size as BackTopProps['size']}
          visibleHeight={Number(v.visible)}
          offset={['16px', '16px']}
          container={() => scroll}
          // Vazio para o clique voltar ao começo da área (com um elemento, rola até a posição dele na tela).
          target=""
          {...(v.content === 'text' && { content: 'Topo' })}
        />
      )}
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('theme', 'Tema', 'light', [['light', 'Claro'], ['primary', 'Marca'], ['dark', 'Escuro']]),
    choice('shape', 'Forma', 'square', [['square', 'Quadrado'], ['circle', 'Círculo']]),
    choice('size', 'Tamanho', 'medium', [['medium', 'M'], ['small', 'P']]),
    choice('content', 'Conteúdo', 'icon', [['icon', 'Padrão'], ['text', 'Texto próprio']], { prop: 'content' }),
    range('visible', 'Aparece depois de (px)', 200, [0, 400, 50], { prop: 'visibleHeight', hint: 'Role a lista para o botão surgir.' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>BackTop é o <b>atalho para o começo</b>, que só aparece depois de a pessoa descer um tanto.</>}
      sections={[
        {
          title: 'Um por página',
          good: { caption: 'Um botão no canto inferior direito, sem cobrir nada importante.', node: <p style={{ textAlign: 'right' }}>↑</p> },
          bad: { caption: 'Vários botões iguais em pontos diferentes.', node: <p style={{ display: 'flex', justifyContent: 'space-between' }}>↑ <span>↑</span> <span>↑</span></p> },
        },
      ]}
      tips={['Ajuste o tamanho para não cobrir conteúdo nem provocar toques sem querer.', 'Numa área com rolagem própria, passe o elemento em container, já montado.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['BackTop'],
      body: jsx('BackTop', [
        str('theme', v.theme, 'light'),
        str('shape', v.shape, 'square'),
        str('size', v.size, 'medium'),
        v.content === 'text' && line('content="Topo"', 'content'),
        num('visible', v.visible, 200, 'visibleHeight'),
      ]),
    }),
  props: propTable<BackTopProps>()([
    { name: 'theme', type: "'light' | 'primary' | 'dark'", default: "'light'", description: 'Cores.' },
    { name: 'shape', type: "'square' | 'circle'", default: "'square'", description: 'Forma.' },
    { name: 'size', type: "'medium' | 'small'", default: "'medium'", description: 'Tamanho.' },
    { name: 'content', type: 'TNode', default: '—', description: 'Conteúdo no lugar do ícone padrão.' },
    { name: 'visibleHeight', type: 'string | number', default: "'200px'", description: 'Rolagem a partir da qual aparece.' },
    { name: 'offset', type: '[direita, base]', default: "['24px', '80px']", description: 'Distância dos cantos.' },
    { name: 'container', type: 'AttachNode', default: "'body'", description: 'Área observada.' },
    { name: 'target', type: 'AttachNode', default: "'body'", description: 'O clique rola até a posição deste elemento na tela.' },
    { name: 'duration', type: 'number', default: '200', description: 'Duração da rolagem, em ms.' },
  ]),
}

export default doc
