import { SIZE, Spinner } from 'baseui/spinner'
import { flag, jsx, propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [choice('size', 'Tamanho', 'medium', [['small', 'P'], ['medium', 'M'], ['large', 'G']], { prop: '$size' }), bool('color', 'Outra cor', false, { prop: '$color' })],
  Preview: ({ values }) => <Spinner role="status" aria-label="Carregando" $size={SIZE[values.size as keyof typeof SIZE]} $color={values.color ? 'contentPositive' : undefined} />,
  Usage: () => <Usage intro="Indica espera curta, sem previsão de fim." tips={['Dê um nome acessível, como aria-label="Carregando".', 'Se a tela tem forma conhecida, use Skeleton.', 'Se dá para medir, use Progress bar.']} />,
  code: (v) =>
    example({ from: 'spinner', imports: v.size === 'medium' ? ['Spinner'] : ['SIZE', 'Spinner'], body: jsx('Spinner', [{ text: 'role="status"' }, { text: 'aria-label="Carregando"' }, v.size !== 'medium' && { key: 'size', text: `$size={SIZE.${v.size}}` }, flag('color', v.color, '$color="contentPositive"')]) }),
  props: propTable<{ $size?: string; $color?: string; $borderWidth?: string }>()([
    { name: '$size', type: 'SIZE ou CSS', default: "'medium'", description: 'Tamanho.' },
    { name: '$color', type: 'cor do tema', default: "'contentAccent'", description: 'Cor da parte que gira.' },
    { name: '$borderWidth', type: 'escala ou CSS', default: '—', description: 'Espessura.' },
  ]),
}
export default doc
