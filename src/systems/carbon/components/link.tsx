import { Link, type LinkProps } from '@carbon/react'
import { ArrowRight } from '@carbon/icons-react'
import { flag, jsx, propTable, raw, str, text } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons } from '../kit'

const toProps = (v: Values) => ({
  size: v.size as LinkProps<'a'>['size'],
  inline: v.inline as boolean,
  visited: v.visited as boolean,
  disabled: v.disabled as boolean,
  renderIcon: v.icon ? ArrowRight : undefined,
})

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Texto', 'Ver a documentação', { prop: 'children' }),
    choice('size', 'Tamanho', 'md', ['sm', 'md', 'lg']),
    bool('inline', 'Dentro de um texto', false, { hint: 'Fica sublinhado, para se distinguir do texto em volta.' }),
    bool('visited', 'Marca visitados', false),
    bool('icon', 'Ícone', false, { prop: 'renderIcon', hint: 'Não use junto de "inline".' }),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => {
    const link = <Link href="#/carbon/link" {...toProps(values)}>{String(values.label)}</Link>
    return values.inline ? <p>Antes de começar, {link} do projeto.</p> : link
  },
  Usage: () => (
    <Usage
      intro={<>Link <b>leva a algum lugar</b>. Se executa uma ação, é um botão.</>}
      sections={[
        {
          title: 'Texto do link',
          good: { caption: 'Diz o destino.', node: <Link href="#/carbon/link">Baixar a fatura de março</Link> },
          bad: { caption: '"Clique aqui" não diz nada fora do contexto.', node: <span><Link href="#/carbon/link">Clique aqui</Link></span> },
        },
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['Link'],
      extraImports: [icons('icon', v.icon, 'ArrowRight')],
      body: jsx('Link', [{ key: 'label', text: 'href="/docs"' }, str('size', v.size, 'md'), flag('inline', v.inline), flag('visited', v.visited), raw('icon', v.icon, 'renderIcon={ArrowRight}'), flag('disabled', v.disabled)], [text('label', v.label)]),
    }),
  props: propTable<LinkProps<'a'>>()([
    { name: 'href', type: 'string', default: '—', description: 'Destino.' },
    { name: 'inline', type: 'boolean', default: 'false', description: 'Sublinhado, dentro de uma frase.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Tamanho do texto.' },
    { name: 'visited', type: 'boolean', default: 'false', description: 'Muda a cor de links já visitados.' },
    { name: 'renderIcon', type: 'ComponentType', default: '—', description: 'Ícone depois do texto.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa o link.' },
  ]),
}
export default doc
