import { Affix, Button, type AffixProps } from 'antd'
import { useRef } from 'react'
import { jsx, line, num, propTable } from '../../code'
import { choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lines } from '../kit'

const paragraphs = Array.from({ length: 10 }, (_, i) => i + 1)

function Demo({ values: v }: { values: Values }) {
  const box = useRef<HTMLDivElement>(null)
  const bottom = v.side === 'bottom'
  return (
    <div ref={box} className="an-scroll an-wide" tabIndex={0} aria-label="Área com rolagem">
      {paragraphs.map((n) => (
        <div key={n}>
          <p>Parágrafo {n} de um texto longo, para haver o que rolar.</p>
          {n === (bottom ? 8 : 2) && (
            <Affix key={`${v.side}-${v.offset}`} target={() => box.current} {...(bottom ? { offsetBottom: Number(v.offset) } : { offsetTop: Number(v.offset) })}>
              <Button type="primary">Salvar alterações</Button>
            </Affix>
          )}
        </div>
      ))}
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('side', 'Prende em', 'top', [['top', 'Cima'], ['bottom', 'Baixo']], { prop: 'offsetTop / offsetBottom' }),
    range('offset', 'Distância (px)', 0, [0, 60, 5], { hint: 'Role a caixa do exemplo para ver o botão prender.' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Mantém um elemento <b>preso à tela</b> enquanto a página rola, como um menu ou a barra de ações.</>}
      sections={[
        {
          title: 'O que prender',
          good: { caption: 'Uma ação que se usa a qualquer altura da página.', node: <p>"Salvar alterações" num formulário longo</p> },
          bad: { caption: 'Blocos grandes que cobrem o conteúdo, principalmente em tela pequena.', node: <p>Meio celular ocupado por um aviso preso</p> },
        },
      ]}
      tips={['Em muitos casos position: sticky do CSS resolve sem JavaScript.', 'O filho não pode ter position absolute.', 'Só a rolagem do target é observada.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Affix', 'Button'],
      body: jsx(
        'Affix',
        [num(v.side === 'bottom' ? 'offsetBottom' : 'offsetTop', v.offset) || line(v.side === 'bottom' ? 'offsetBottom={0}' : 'offsetTop={0}', 'side')],
        lines('<Button type="primary">Salvar alterações</Button>'),
      ),
    }),
  props: propTable<AffixProps>()([
    { name: 'offsetTop', type: 'number', default: '0', description: 'Distância do topo.' },
    { name: 'offsetBottom', type: 'number', default: '—', description: 'Distância da base.' },
    { name: 'target', type: '() => Window | HTMLElement | null', default: 'window', description: 'Área que rola.' },
    { name: 'onChange', type: '(preso) => void', default: '—', description: 'Prendeu ou soltou.' },
  ]),
}

export default doc
