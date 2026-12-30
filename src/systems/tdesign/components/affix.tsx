import { Affix, Button, type AffixProps } from 'tdesign-react'
import { useRef } from 'react'
import { jsx, line, propTable } from '../../code'
import { choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lines } from '../kit'

const paragraphs = Array.from({ length: 10 }, (_, i) => i + 1)

function Demo({ values: v }: { values: Values }) {
  const box = useRef<HTMLDivElement>(null)
  const bottom = v.side === 'bottom'
  return (
    <div ref={box} className="td-scroll" tabIndex={0} aria-label="Área com rolagem" style={{ padding: '0 12px' }}>
      {paragraphs.map((n) => (
        <div key={n}>
          <p>Parágrafo {n} de um texto longo, para haver o que rolar.</p>
          {n === (bottom ? 8 : 2) && (
            <Affix key={`${v.side}-${v.offset}`} container={() => box.current!} {...(bottom ? { offsetBottom: Number(v.offset) } : { offsetTop: Number(v.offset) })}>
              <Button theme="primary">Salvar alterações</Button>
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
      intro={<>Affix mantém um elemento <b>preso à vista</b> enquanto o conteúdo rola.</>}
      sections={[
        {
          title: 'O que prender',
          good: { caption: 'Uma ação que se usa em qualquer altura da página.', node: <p>"Salvar alterações" num formulário longo</p> },
          bad: { caption: 'Um bloco grande que cobre o que se quer ler.', node: <p>Meio celular ocupado por um aviso preso</p> },
        },
      ]}
      tips={['Em muitos casos o position: sticky do CSS resolve sem JavaScript.', 'A prop container diz qual rolagem observar; o padrão é a janela do navegador.']}
    />
  ),
  code: (v) => {
    const prop = v.side === 'bottom' ? 'offsetBottom' : 'offsetTop'
    return example({
      imports: ['Affix', 'Button'],
      body: jsx('Affix', [line(`${prop}={${v.offset}}`, v.offset ? 'offset' : 'side')], lines('<Button theme="primary">Salvar alterações</Button>')),
    })
  },
  props: propTable<AffixProps>()([
    { name: 'offsetTop', type: 'number', default: '0', description: 'Distância do topo quando preso.' },
    { name: 'offsetBottom', type: 'number', default: '0', description: 'Distância da base quando preso.' },
    { name: 'container', type: '() => HTMLElement | Window', default: '() => window', description: 'Qual área rolável observar.' },
    { name: 'zIndex', type: 'number', default: '—', description: 'Ordem de empilhamento.' },
    { name: 'onFixedChange', type: '(fixed, { top }) => void', default: '—', description: 'Prendeu ou soltou.' },
    { name: 'children', type: 'TNode', default: '—', description: 'O que fica preso.' },
  ]),
}

export default doc
