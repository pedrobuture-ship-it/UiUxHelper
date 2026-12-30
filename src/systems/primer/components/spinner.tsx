import { Spinner, type SpinnerProps } from '@primer/react'
import { jsx, propTable, str } from '../../code'
import { choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    choice('size', 'Tamanho', 'medium', [['small', 'P'], ['medium', 'M'], ['large', 'G']]),
    txt('srText', 'Texto para leitores de tela', 'Carregando'),
    choice('delay', 'Esperar antes de mostrar', 'não', [['não', 'Não'], ['short', 'Curto'], ['long', 'Longo']]),
  ],
  Preview: ({ values }) => (
    <Spinner key={String(values.delay)} size={values.size as SpinnerProps['size']} srText={String(values.srText)} delay={values.delay === 'não' ? false : (values.delay as 'short' | 'long')} />
  ),
  Usage: () => <Usage intro="Indica que algo está em andamento sem saber quanto falta." tips={['Para esperas menores que um segundo, não mostre nada: use delay.', 'Acima de três segundos, prefira um progresso com medida.', 'Botões já têm a prop loading.']} />,
  code: (v) =>
    example({
      imports: ['Spinner'],
      body: jsx('Spinner', [str('size', v.size, 'medium'), str('srText', v.srText, 'Loading'), str('delay', v.delay, 'não')]),
    }),
  props: propTable<SpinnerProps>()([
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", description: 'Diâmetro.' },
    { name: 'srText', type: 'string | null', default: "'Loading'", description: 'Anunciado; traduza.' },
    { name: 'delay', type: "boolean | 'short' | 'long' | number", default: 'false', description: 'Espera antes de aparecer.' },
  ]),
}
export default doc
