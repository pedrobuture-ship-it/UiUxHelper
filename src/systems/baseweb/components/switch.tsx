import { useState } from 'react'
import { Switch, type SwitchProps } from 'baseui/switch'
import { flag, jsx, propTable, str, text } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, state, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [checked, setChecked] = useState(true)
  return (
    <Switch
      checked={checked}
      onChange={(e) => setChecked(e.currentTarget.checked)}
      size={values.size as SwitchProps['size']}
      labelPlacement={values.labelPlacement as SwitchProps['labelPlacement']}
      showIcon={values.showIcon as boolean}
      disabled={values.disabled as boolean}
    >
      {String(values.label)}
    </Switch>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Texto', 'Compartilhar minha viagem', { prop: 'children' }),
    choice('size', 'Tamanho', 'default', [['small', 'P'], ['default', 'M']]),
    choice('labelPlacement', 'Texto fica', 'right', [['left', 'Antes'], ['right', 'Depois']]),
    bool('showIcon', 'Ícone', false),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="Switch liga e desliga algo na hora, sem precisar salvar." tips={['O texto descreve o que fica ligado, e não muda com o estado.', 'Se a mudança só vale ao salvar, use Checkbox.']} />,
  code: (v) =>
    example({
      from: 'switch',
      imports: ['Switch'],
      extraImports: [useStateImport],
      setup: [state('checked', 'true')],
      body: jsx('Switch', [{ text: 'checked={checked}' }, { text: 'onChange={(e) => setChecked(e.currentTarget.checked)}' }, str('size', v.size, 'default'), str('labelPlacement', v.labelPlacement, 'right'), flag('showIcon', v.showIcon), flag('disabled', v.disabled)], [text('label', v.label)]),
    }),
  props: propTable<SwitchProps>()([
    { name: 'checked', type: 'boolean', default: 'false', description: 'Ligado.' },
    { name: 'onChange', type: '(evento) => void', default: '—', description: 'Mudança.' },
    { name: 'size', type: "'small' | 'default'", default: "'default'", description: 'Tamanho.' },
    { name: 'showIcon', type: 'boolean', default: 'false', description: 'Marca dentro do botão.' },
    { name: 'labelPlacement', type: "'left' | 'right'", default: "'right'", description: 'Lado do texto.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa.' },
  ]),
}
export default doc
