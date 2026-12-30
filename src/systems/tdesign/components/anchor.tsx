import { Anchor, type AnchorProps } from 'tdesign-react'
import { useId, useRef } from 'react'
import { jsx, line, num, propTable, str } from '../../code'
import { choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { NoNavigation } from '../demo'
import { example } from '../kit'

const { AnchorItem } = Anchor
const sections = ['Entrega', 'Pagamento', 'Garantia']

function Demo({ values: v }: { values: Values }) {
  const box = useRef<HTMLDivElement>(null)
  // O alvo de cada item é um seletor CSS: o id precisa ser único nesta janela.
  const id = `ancora${useId().replace(/\W/g, '')}`
  return (
    // NoNavigation: o site navega pelo endereço, então o "#id" do link não pode chegar a ele.
    <NoNavigation className="row td-wide">
      <Anchor key={`${v.size}-${v.target}-${v.bounds}`} size={v.size as AnchorProps['size']} targetOffset={Number(v.target)} bounds={Number(v.bounds)} container={() => box.current!}>
        {sections.map((s, i) => (
          <AnchorItem key={s} href={`#${id}-${i}`} title={s} />
        ))}
      </Anchor>
      <div ref={box} className="td-scroll" tabIndex={0} aria-label="Texto com seções" style={{ flex: 1, width: 'auto', minWidth: 0, padding: '0 12px' }}>
        {sections.map((s, i) => (
          <section key={s}>
            <h4 id={`${id}-${i}`}>{s}</h4>
            <p>Regras de {s.toLowerCase()} do pedido, com detalhes suficientes para precisar rolar até a próxima parte.</p>
            <p>Segundo parágrafo da seção, também só para ocupar espaço na demonstração.</p>
          </section>
        ))}
      </div>
    </NoNavigation>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('size', 'Tamanho', 'medium', [['small', 'P'], ['medium', 'M'], ['large', 'G']]),
    range('target', 'Folga ao rolar (px)', 0, [0, 48, 4], { prop: 'targetOffset', hint: 'Quanto sobra acima do título depois do clique.' }),
    range('bounds', 'Margem do item ativo (px)', 5, [0, 60, 5], { prop: 'bounds' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Anchor salta entre <b>partes de uma mesma página</b> longa e mostra em qual delas se está.</>}
      sections={[
        {
          title: 'Anchor ou Tabs',
          good: { caption: 'Seções de um texto corrido, todas na mesma página.', node: <p>Entrega · Pagamento · Garantia</p> },
          bad: { caption: 'Conteúdos separados que se trocam: isso é Tabs.', node: <p>Meus dados · Meus pedidos</p> },
        },
      ]}
      tips={['A diretriz põe a lista fixa à esquerda ou à direita do conteúdo.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Anchor'],
      setup: [line('const { AnchorItem } = Anchor')],
      body: jsx(
        'Anchor',
        [str('size', v.size, 'medium'), v.target !== 0 && { key: 'target', text: `targetOffset={${v.target}}` }, num('bounds', v.bounds, 5)],
        [line('<AnchorItem href="#entrega" title="Entrega" />'), line('<AnchorItem href="#pagamento" title="Pagamento" />')],
      ),
    }),
  props: propTable<AnchorProps>()([
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", description: 'Tamanho dos itens.' },
    { name: 'container', type: '() => HTMLElement | Window', default: '() => window', description: 'Área rolável.' },
    { name: 'targetOffset', type: 'number', default: '0', description: 'Folga acima do destino.' },
    { name: 'bounds', type: 'number', default: '5', description: 'Margem para considerar um item ativo.' },
    { name: 'affixProps', type: 'AffixProps', default: '—', description: 'Prende a própria lista com Affix.' },
    { name: 'onChange', type: '(atual, anterior) => void', default: '—', description: 'Mudou o item ativo.' },
  ]),
}

export default doc
