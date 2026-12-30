import { SlidingButton, type SlidingButtonProps } from 'baseui/sliding-button'
import { flag, jsx, num, propTable, str } from '../../code'
import { bool, choice, range, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Texto', 'Deslize para iniciar'),
    choice('threshold', 'Exigência', 'high', [['low', 'Baixa', 'Confirma com pouco arraste.'], ['high', 'Alta', 'Precisa ir quase até o fim.']]),
    range('slideBackAfterMs', 'Volta depois de (ms)', 1500, [500, 4000, 500]),
    bool('isLoading', 'Carregando'),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div style={{ width: 300, maxWidth: '100%' }}>
      <SlidingButton
        label={String(values.label)}
        threshold={values.threshold as SlidingButtonProps['threshold']}
        slideBackAfterMs={Number(values.slideBackAfterMs)}
        isLoading={values.isLoading as boolean}
        isDisabled={values.isDisabled as boolean}
      />
    </div>
  ),
  Usage: () => (
    <Usage
      intro="Deslizar para confirmar evita o toque acidental em ações que valem de verdade, como iniciar uma corrida."
      tips={['Use em telas de toque e para poucas ações.', 'Ofereça um jeito de fazer o mesmo pelo teclado.']}
    />
  ),
  code: (v) =>
    example({
      from: 'sliding-button',
      imports: ['SlidingButton'],
      body: jsx('SlidingButton', [str('label', v.label), str('threshold', v.threshold, 'high'), num('slideBackAfterMs', v.slideBackAfterMs), flag('isLoading', v.isLoading), flag('isDisabled', v.isDisabled), { text: 'onComplete={() => console.log("confirmado")}' }]),
    }),
  props: propTable<SlidingButtonProps>()([
    { name: 'label', type: 'string', default: 'obrigatório', description: 'Instrução.' },
    { name: 'threshold', type: "'low' | 'high'", default: "'high'", description: 'Quanto arrastar.' },
    { name: 'onComplete', type: '() => void', default: '—', description: 'Chamada ao confirmar.' },
    { name: 'slideBackAfterMs', type: 'number', default: '—', description: 'Volta ao começo.' },
    { name: 'isLoading', type: 'boolean', default: 'false', description: 'Espera.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa.' },
  ]),
}
export default doc
