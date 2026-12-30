import { KeybindingHint } from '@primer/react/experimental'
import type { ComponentProps } from 'react'
import { jsx, propTable, str } from '../../code'
import { choice, select } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = ComponentProps<typeof KeybindingHint>

const doc: ComponentDoc = {
  controls: [
    select('keys', 'Atalho', 'Mod+K', ['Mod+K', 'Mod+Shift+P', 'Control+Enter', 'g i', 'Escape']),
    choice('format', 'Formato', 'condensed', [['condensed', 'Símbolos'], ['full', 'Por extenso']]),
    choice('size', 'Tamanho', 'normal', [['small', 'P'], ['normal', 'M']]),
  ],
  Preview: ({ values }) => <KeybindingHint keys={String(values.keys)} format={values.format as Props['format']} size={values.size as Props['size']} />,
  Usage: () => <Usage intro="Mostra um atalho de teclado com as teclas do sistema da pessoa. Mod é ⌘ no Mac e Ctrl nos outros." tips={['Experimental: importe de @primer/react/experimental.', 'É só a dica: o atalho em si você implementa.', 'Espaço separa teclas em sequência; + junta teclas apertadas juntas.']} />,
  code: (v) =>
    example({
      from: '@primer/react/experimental',
      imports: ['KeybindingHint'],
      body: jsx('KeybindingHint', [str('keys', v.keys), str('format', v.format, 'condensed'), str('size', v.size, 'normal')]),
    }),
  props: propTable<Props>()([
    { name: 'keys', type: 'string', default: 'obrigatório', description: 'Ex.: Mod+K.' },
    { name: 'format', type: "'condensed' | 'full'", default: "'condensed'", description: 'Símbolos ou nomes.' },
    { name: 'variant', type: "'normal' | 'onEmphasis' | 'onPrimary'", default: "'normal'", description: 'Sobre fundo escuro ou primário.' },
    { name: 'size', type: "'small' | 'normal'", default: "'normal'", description: 'Tamanho.' },
  ]),
}
export default doc
