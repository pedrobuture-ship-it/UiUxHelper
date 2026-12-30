import { Link, type LinkProps } from '@react-spectrum/s2'
import { flag, jsx, line, propTable, str, text } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const toProps = (v: Values): Omit<LinkProps, 'children'> => ({
  variant: v.variant as LinkProps['variant'],
  isStandalone: v.isStandalone as boolean,
  isQuiet: v.isQuiet as boolean,
  staticColor: (v.staticColor || undefined) as LinkProps['staticColor'],
})

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Texto', 'Ver o histórico de pedidos', { prop: 'children' }),
    choice('variant', 'Variante', 'primary', [['primary', 'Primária'], ['secondary', 'Secundária']]),
    bool('isStandalone', 'Sozinho', false, { hint: 'Fora de um parágrafo, com o peso de um controle.' }),
    bool('isQuiet', 'Discreto', false, { hint: 'Sem sublinhado; só funciona em link sozinho.' }),
    choice('staticColor', 'Cor fixa', '', [['', 'Do tema'], ['white', 'Branca', 'Para fundos escuros ou fotos.'], ['black', 'Preta', 'Para fundos claros.']]),
  ],
  Preview: ({ values }) => {
    const link = (
      <Link href="https://exemplo.com.br" target="_blank" {...toProps(values)}>
        {String(values.label)}
      </Link>
    )
    const background = values.staticColor === 'white' ? '#1d3a6e' : values.staticColor === 'black' ? '#f2d9a0' : undefined
    return background ? <div style={{ background, borderRadius: 12, padding: 24 }}>{link}</div> : link
  },
  Usage: () => (
    <Usage
      intro={
        <>
          Link <b>leva a outro lugar</b>. Para fazer algo (salvar, apagar), use botão; para um link com cara de botão, <b>LinkButton</b>.
        </>
      }
      sections={[
        {
          title: 'Texto do link',
          good: {
            caption: 'Diz o destino, mesmo lido fora da frase.',
            node: (
              <span>
                Consulte as <Link href="#/spectrum/link">regras de troca e devolução</Link>.
              </span>
            ),
          },
          bad: {
            caption: 'Leitores de tela listam só o texto dos links: "clique aqui" não diz nada.',
            node: (
              <span>
                Para as regras, <Link href="#/spectrum/link">clique aqui</Link>.
              </span>
            ),
          },
        },
      ]}
      tips={['Links são para o meio do texto, não para títulos.', 'O discreto é menos acessível: só onde o contexto deixa óbvio que é link, como num rodapé.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Link'],
      body: jsx(
        'Link',
        [
          line('href="https://exemplo.com.br"'),
          line('target="_blank"'),
          str('variant', v.variant, 'primary'),
          flag('isStandalone', v.isStandalone),
          flag('isQuiet', v.isQuiet),
          str('staticColor', v.staticColor, ''),
        ],
        [text('label', v.label)],
      ),
    }),
  props: propTable<LinkProps>()([
    { name: 'href', type: 'string', default: '—', description: 'Destino.' },
    { name: 'target', type: 'string', default: '—', description: 'Onde abrir.' },
    { name: 'variant', type: "'primary' | 'secondary'", default: "'primary'", description: 'Destaque da cor.' },
    { name: 'isStandalone', type: 'boolean', default: 'false', description: 'Fora de um texto corrido.' },
    { name: 'isQuiet', type: 'boolean', default: 'false', description: 'Sem sublinhado (com isStandalone).' },
    { name: 'staticColor', type: "'white' | 'black' | 'auto'", default: '—', description: 'Cor fixa para fundos coloridos.' },
    { name: 'onPress', type: '() => void', default: '—', description: 'Chamado no clique ou toque.' },
  ]),
}

export default doc
