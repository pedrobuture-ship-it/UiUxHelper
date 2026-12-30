import { Link, type LinkProps } from '@fluentui/react-components'
import { example, flag, jsx, propTable, str, text } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'

const appearances = [
  { value: 'default', hint: 'Na cor do tema. O mais acessível: use na maior parte das vezes.' },
  { value: 'subtle', hint: 'Na cor do texto. Menos evidente; para áreas de navegação, como rodapés.' },
]

const toProps = (v: Values) => ({
  appearance: v.appearance as LinkProps['appearance'],
  inline: v.inline as boolean,
  disabled: v.disabled as boolean,
})

const stay = (e: { preventDefault: () => void }) => e.preventDefault()

const doc: ComponentDoc = {
  controls: [
    { type: 'variant', key: 'appearance', label: 'Aparência', default: 'default', options: appearances },
    { type: 'text', key: 'label', prop: 'children', label: 'Texto', default: 'Ver política de privacidade', hint: 'Deve fazer sentido fora da frase. Nada de "clique aqui".' },
    { type: 'boolean', key: 'inline', label: 'No meio do texto', default: false, hint: 'Sublinhado em repouso, para se distinguir do texto em volta.' },
    { type: 'boolean', key: 'disabled', label: 'Desativado', default: false },
  ],

  // O href é só de exemplo: o clique não sai da página.
  Preview: ({ values }) => (
    <Link {...toProps(values)} href="#exemplo" onClick={stay}>
      {String(values.label)}
    </Link>
  ),
  Sample: ({ option }) => <Link appearance={option as LinkProps['appearance']}>Link</Link>,

  Usage: () => (
    <Usage
      intro={
        <>
          Use para <b>navegar</b>, dentro do app ou para outro site. Para executar uma ação, use um{' '}
          <b>Button</b> (subtle ou transparent, se quiser discrição).
        </>
      }
      sections={[
        {
          title: 'Texto do link',
          good: {
            caption: 'O link diz para onde leva.',
            node: (
              <span>
                Leia os <Link inline>termos de uso</Link> antes de continuar.
              </span>
            ),
          },
          bad: {
            caption: '"Clique aqui" não diz nada sozinho.',
            node: (
              <span>
                Para ler os termos, <Link inline>clique aqui</Link>.
              </span>
            ),
          },
        },
      ]}
      tips={[
        'Dê duas pistas de que é clicável, como cor e sublinhado.',
        'Se abre em nova aba, avise antes, com ícone e aria-label.',
        'Não mostre a URL como texto do link.',
      ]}
    />
  ),

  code: (v) =>
    example({
      imports: ['Link'],
      body: jsx(
        'Link',
        [
          { text: 'href="/privacidade"' },
          str('appearance', v.appearance, 'default'),
          flag('inline', v.inline),
          flag('disabled', v.disabled),
        ],
        [text('label', v.label)],
      ),
    }),

  props: propTable<LinkProps & { href?: string }>()([
    { name: 'href', type: 'string', default: '—', description: 'Destino. Sem ele, o Link vira um botão.' },
    { name: 'appearance', type: "'default' | 'subtle'", default: "'default'", description: 'Estilo visual.' },
    { name: 'inline', type: 'boolean', default: 'false', description: 'Para links dentro de um texto.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa o link.' },
    { name: 'disabledFocusable', type: 'boolean', default: 'false', description: 'Desativado, mas focável.' },
  ]),
}

export default doc
