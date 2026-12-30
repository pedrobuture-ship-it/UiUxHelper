import { Link, type LinkProps } from 'tdesign-react'
import { ChevronRightIcon, LinkIcon } from 'tdesign-icons-react'
import { flag, jsx, propTable, raw, str, text } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { NoNavigation } from '../demo'
import { example, icons, sizeControl, sizeDoc, themeControl, type Size, type Theme } from '../kit'

const toProps = (v: Values): LinkProps => ({
  theme: v.theme as Theme,
  size: v.size as Size,
  hover: v.hover as LinkProps['hover'],
  underline: v.underline as boolean,
  disabled: v.disabled as boolean,
  prefixIcon: v.prefix ? <LinkIcon /> : undefined,
  suffixIcon: v.suffix ? <ChevronRightIcon /> : undefined,
})

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Texto', 'Ver histórico do pedido', { prop: 'children' }),
    themeControl('primary'),
    sizeControl(),
    choice('hover', 'Ao passar o mouse', 'underline', [['underline', 'Sublinha'], ['color', 'Muda a cor']]),
    bool('underline', 'Sempre sublinhado', false),
    bool('prefix', 'Ícone antes', false, { prop: 'prefixIcon' }),
    bool('suffix', 'Ícone depois', false, { prop: 'suffixIcon' }),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <NoNavigation>
      <Link href="#" {...toProps(values)}>
        {String(values.label)}
      </Link>
    </NoNavigation>
  ),
  Usage: () => (
    <Usage
      intro={<>Link <b>leva a outro lugar</b>: outra página, um site externo ou a fonte de uma informação.</>}
      sections={[
        {
          title: 'Texto que antecipa o destino',
          good: { caption: 'Dá para saber o que vai abrir antes de clicar.', node: <NoNavigation><Link href="#" theme="primary">Regras de reembolso</Link></NoNavigation> },
          bad: { caption: '"Clique aqui" não diz nada fora da frase.', node: <NoNavigation><Link href="#" theme="primary">Clique aqui</Link></NoNavigation> },
        },
      ]}
      tips={['Não amontoe links: a diretriz pede uma quantidade moderada por página.', 'Para uma tarefa que começa e termina ali (apagar, comprar), use um Button.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Link'],
      extraImports: [icons(!!v.prefix && 'LinkIcon', !!v.suffix && 'ChevronRightIcon')],
      body: jsx(
        'Link',
        [
          { text: 'href="/pedidos"' },
          str('theme', v.theme, 'default'),
          str('size', v.size, 'medium'),
          str('hover', v.hover, 'underline'),
          flag('underline', v.underline),
          raw('prefix', v.prefix, 'prefixIcon={<LinkIcon />}'),
          raw('suffix', v.suffix, 'suffixIcon={<ChevronRightIcon />}'),
          flag('disabled', v.disabled),
        ],
        [text('label', v.label)],
      ),
    }),
  props: propTable<LinkProps>()([
    { name: 'href', type: 'string', default: "''", description: 'Destino.' },
    { name: 'target', type: 'string', default: "''", description: 'Como no HTML, por exemplo _blank.' },
    { name: 'theme', type: "'default' | 'primary' | 'success' | 'warning' | 'danger'", default: "'default'", description: 'Cor.' },
    sizeDoc,
    { name: 'hover', type: "'underline' | 'color'", default: "'underline'", description: 'Resposta ao mouse.' },
    { name: 'underline', type: 'boolean', default: 'false', description: 'Sublinhado o tempo todo.' },
    { name: 'prefixIcon', type: 'TElement', default: '—', description: 'Ícone antes.' },
    { name: 'suffixIcon', type: 'TElement', default: '—', description: 'Ícone depois.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Sem navegação.' },
  ]),
}

export default doc
