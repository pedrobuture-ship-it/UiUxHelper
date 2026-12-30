import Link, { type LinkProps } from '@cloudscape-design/components/link'
import Box from '@cloudscape-design/components/box'
import { flag, jsx, propTable, str, text } from '../../code'
import { bool, choice, select, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { NoNavigation } from '../demo'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    choice('variant', 'Variante', 'secondary', [
      ['secondary', 'Secundário', 'O padrão dentro de textos.'],
      ['primary', 'Primário', 'Para se destacar, como o nome de um recurso numa tabela.'],
      ['info', 'Info', 'Abre o painel de ajuda, ao lado de um título.'],
    ]),
    txt('label', 'Texto', 'Como as filas funcionam', { prop: 'children' }),
    select('fontSize', 'Tamanho', 'body-m', ['body-s', 'body-m', 'heading-s', 'heading-m', 'heading-l'], { hint: 'A variante info usa o próprio tamanho pequeno.' }),
    bool('external', 'Externo'),
  ],
  Preview: ({ values }) => (
    <NoNavigation className="">
      <Link
        variant={values.variant as LinkProps['variant']}
        fontSize={values.variant === 'info' ? undefined : (values.fontSize as LinkProps['fontSize'])}
        external={values.external as boolean}
        href="https://cloudscape.design/"
        externalIconAriaLabel="Abre em nova aba"
      >
        {String(values.label)}
      </Link>
    </NoNavigation>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Link <b>leva</b> a outra página ou abre ajuda. Para fazer alguma coisa, use Button.
        </>
      }
      sections={[
        {
          title: 'Texto do link',
          good: { caption: 'Diz para onde leva, mesmo lido sozinho.', node: <NoNavigation><Box>Veja <Link href="https://cloudscape.design/">os limites de cada fila</Link>.</Box></NoNavigation> },
          bad: { caption: '"Clique aqui" não informa nada.', node: <NoNavigation><Box>Para os limites, <Link href="https://cloudscape.design/">clique aqui</Link>.</Box></NoNavigation> },
        },
      ]}
      tips={['Todo link de navegação precisa de href; use onFollow para roteamento, assim dá para abrir em nova aba.', 'Se sair da página perderia dados, avise antes com um diálogo de alterações não salvas.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Link'],
      body: jsx(
        'Link',
        [
          str('variant', v.variant, 'secondary'),
          v.variant !== 'info' && str('fontSize', v.fontSize, 'body-m'),
          { text: 'href="https://cloudscape.design/"' },
          flag('external', v.external),
          !!v.external && { key: 'external', text: 'externalIconAriaLabel="Abre em nova aba"' },
        ],
        [text('label', v.label)],
      ),
    }),
  props: propTable<LinkProps>()([
    { name: 'href', type: 'string', default: '—', description: 'Destino.' },
    { name: 'variant', type: "'secondary' | 'primary' | 'info' | 'awsui-value-large'", default: "'secondary'", description: 'Estilo.' },
    { name: 'fontSize', type: "'body-s' | 'body-m' | 'heading-*' | 'display-l' | 'inherit'", default: "'body-m'", description: 'Tamanho do texto.' },
    { name: 'color', type: "'normal' | 'inverted'", default: "'normal'", description: 'Para fundos escuros, como um alerta.' },
    { name: 'external', type: 'boolean', default: 'false', description: 'Ícone e abertura em nova aba.' },
    { name: 'externalIconAriaLabel', type: 'string', default: '—', description: 'Nome do ícone externo.' },
    { name: 'onFollow', type: '({ detail }) => void', default: '—', description: 'Para roteadores no cliente.' },
    { name: 'ariaLabel', type: 'string', default: '—', description: 'Nome quando o texto não basta.' },
  ]),
}

export default doc
