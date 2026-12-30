import { Rating, RatingDisplay, type RatingProps } from '@fluentui/react-components'
import { bool, choice, range, variant } from '../../controls'
import { example, jsx, num, propTable, str } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'

const toProps = (v: Values) => ({
  color: v.color as RatingProps['color'],
  size: v.size as RatingProps['size'],
  max: Number(v.max),
})

const doc: ComponentDoc = {
  controls: [
    variant('color', 'Cor', 'marigold', {
      neutral: 'O padrão, discreto.',
      brand: 'Na cor da marca.',
      marigold: 'Amarelo: chama atenção para a nota.',
    }),
    bool('display', 'Só exibição', false, { prop: false, hint: 'Troca por RatingDisplay, para mostrar uma nota já dada.' }),
    range('value', 'Nota', 4, [1, 5, 1]),
    choice('step', 'Passo', '1', [['1', 'Inteiras'], ['0.5', 'Meias']]),
    choice('max', 'Máximo', '5', ['5', '10']),
    choice('size', 'Tamanho', 'extra-large', [['small', 'P'], ['medium', 'M'], ['large', 'G'], ['extra-large', 'GG']], { hint: 'Para a pessoa avaliar, use o maior.' }),
  ],

  Preview: ({ values }) =>
    values.display ? (
      <RatingDisplay {...toProps(values)} value={Number(values.value)} count={128} />
    ) : (
      <Rating key={`${values.value}-${values.step}`} {...toProps(values)} step={Number(values.step) as 1 | 0.5} defaultValue={Number(values.value)} aria-label="Sua nota" />
    ),
  Sample: ({ option }) => <RatingDisplay color={option as RatingProps['color']} value={3} size="small" aria-label={option} />,

  Usage: () => (
    <Usage
      intro={
        <>
          Mostra ou coleta <b>quanto alguém gostou</b> de algo. Para coletar, <b>Rating</b>; para só mostrar a média,{' '}
          <b>RatingDisplay</b>.
        </>
      }
      sections={[
        {
          title: 'Exibir a média',
          good: { caption: 'Número e quantidade de avaliações.', node: <RatingDisplay value={4.3} count={87} color="marigold" /> },
          bad: { caption: 'Parece clicável e esconde o número.', node: <Rating defaultValue={4} aria-label="Média" /> },
        },
      ]}
      tips={['As estrelas precisam de contraste 3:1, a menos que a nota também esteja em texto.']}
    />
  ),

  code: (v) => {
    const tag = v.display ? 'RatingDisplay' : 'Rating'
    const [open, ...rest] = jsx(tag, [
      str('color', v.color, 'neutral'),
      num('value', v.value, undefined, v.display ? 'value' : 'defaultValue'),
      v.display ? { text: 'count={128}' } : num('step', v.step, 1),
      num('max', v.max, 5),
      str('size', v.size, v.display ? 'medium' : 'extra-large'),
    ])
    return example({ imports: [tag], body: [{ ...open, key: 'display' }, ...rest] })
  },

  props: propTable<RatingProps>()([
    { name: 'value', type: 'number', default: '—', description: 'Nota, quando controlado.' },
    { name: 'defaultValue', type: 'number', default: '—', description: 'Nota inicial.' },
    { name: 'max', type: 'number', default: '5', description: 'Quantidade de itens.' },
    { name: 'step', type: '1 | 0.5', default: '1', description: 'Permite meias notas.' },
    { name: 'color', type: "'neutral' | 'brand' | 'marigold'", default: "'neutral'", description: 'Cor.' },
    { name: 'size', type: "'small' a 'extra-large'", default: "'extra-large'", description: 'Tamanho.' },
    { name: 'iconFilled', type: 'React.ElementType', default: 'estrela', description: 'Ícone preenchido. Há também iconOutline.' },
    { name: 'onChange', type: '(ev, data) => void', default: '—', description: 'Chamado ao avaliar.' },
  ]),
}

export default doc
