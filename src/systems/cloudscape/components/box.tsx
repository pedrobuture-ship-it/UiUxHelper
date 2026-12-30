import Box, { type BoxProps } from '@cloudscape-design/components/box'
import { propTable } from '../../code'
import { select } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on } from '../kit'

const list = (values: string[]): [string, string][] => values.map((v) => [v, v === 'none' ? 'Padrão' : v])

const prop = <K extends keyof BoxProps>(v: Values, key: K) => (v[key as string] && v[key as string] !== 'none' ? (v[key as string] as BoxProps[K]) : undefined)

function Demo({ values }: { values: Values }) {
  return (
    <div className="cs-field">
      <Box
        variant={prop(values, 'variant')}
        fontSize={prop(values, 'fontSize')}
        color={prop(values, 'color')}
        textAlign={prop(values, 'textAlign')}
        padding={prop(values, 'padding')}
      >
        Fila de pedidos
      </Box>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    select('variant', 'Variante', 'div', list(['div', 'h1', 'h2', 'h3', 'p', 'strong', 'small', 'code', 'awsui-key-label', 'awsui-value-large'])),
    select('fontSize', 'Tamanho da letra', 'none', list(['none', 'body-s', 'body-m', 'heading-s', 'heading-m', 'heading-l', 'display-l'])),
    select('color', 'Cor', 'none', list(['none', 'text-label', 'text-body-secondary', 'text-status-error', 'text-status-success', 'text-status-info', 'text-status-inactive'])),
    select('textAlign', 'Alinhamento', 'none', list(['none', 'left', 'center', 'right'])),
    select('padding', 'Espaço interno', 'none', list(['none', 'xs', 's', 'm', 'l', 'xl'])),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Texto e blocos simples com a <b>tipografia e o espaçamento</b> do sistema, sem CSS próprio.
        </>
      }
      sections={[
        {
          title: 'Significado',
          good: { caption: 'A variante diz o que o texto é.', node: <Demo values={{ variant: 'awsui-key-label' }} /> },
          bad: { caption: 'Cor de erro usada só como enfeite.', node: <Demo values={{ variant: 'div', color: 'text-status-error' }} /> },
        },
      ]}
      tips={['Escolha a variante pela hierarquia e ajuste só o tamanho com `fontSize`.', 'Para vários parágrafos com listas, use Text content.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Box'],
      body: [
        '<Box',
        on('variant', v.variant !== 'div', `  variant="${v.variant}"`),
        on('fontSize', v.fontSize !== 'none', `  fontSize="${v.fontSize}"`),
        on('color', v.color !== 'none', `  color="${v.color}"`),
        on('textAlign', v.textAlign !== 'none', `  textAlign="${v.textAlign}"`),
        on('padding', v.padding !== 'none', `  padding="${v.padding}"`),
        '>',
        '  Fila de pedidos',
        '</Box>',
      ],
    }),
  props: propTable<BoxProps>()([
    { name: 'variant', type: "'div' | 'span' | 'h1'…'h5' | 'p' | 'strong' | 'small' | 'code' | 'awsui-key-label' | …", default: "'div'", description: 'Elemento e estilo.' },
    { name: 'fontSize', type: "'body-s' | 'body-m' | 'heading-xs' … 'display-l'", default: '—', description: 'Tamanho da letra.' },
    { name: 'color', type: "'text-label' | 'text-body-secondary' | 'text-status-…' | …", default: '—', description: 'Cor do texto.' },
    { name: 'textAlign', type: "'left' | 'center' | 'right'", default: '—', description: 'Alinhamento.' },
    { name: 'margin', type: 'tamanho | { top, right, bottom, left, horizontal, vertical }', default: '—', description: 'Espaço externo.' },
    { name: 'padding', type: 'tamanho | { top, right, bottom, left, horizontal, vertical }', default: '—', description: 'Espaço interno.' },
    { name: 'display', type: "'block' | 'inline' | 'inline-block' | 'none'", default: '—', description: 'Modo de exibição.' },
    { name: 'float', type: "'left' | 'right'", default: '—', description: 'Flutua o bloco.' },
    { name: 'tagOverride', type: 'string', default: '—', description: 'Troca a marcação HTML.' },
  ]),
}

export default doc
