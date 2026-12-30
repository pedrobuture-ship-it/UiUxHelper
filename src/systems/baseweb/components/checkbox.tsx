import { useState } from 'react'
import { Checkbox, type CheckboxProps } from 'baseui/checkbox-v2'
import { flag, jsx, propTable, str, text } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, state, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [checked, setChecked] = useState(false)
  return (
    <Checkbox
      checked={checked}
      onChange={(e) => setChecked(e.currentTarget.checked)}
      isIndeterminate={values.isIndeterminate as boolean}
      labelPlacement={values.labelPlacement as CheckboxProps['labelPlacement']}
      error={values.error as boolean}
      disabled={values.disabled as boolean}
    >
      {String(values.label)}
    </Checkbox>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Texto', 'Receber o recibo por e-mail', { prop: 'children' }),
    choice('labelPlacement', 'Texto fica', 'right', [['left', 'Antes'], ['right', 'Depois']]),
    bool('isIndeterminate', 'Parcial', false, { hint: 'Quando só parte dos filhos está marcada.' }),
    bool('error', 'Erro'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro="Caixa de seleção liga ou desliga uma opção independente. A mudança costuma valer só ao salvar."
      tips={['Escreva a opção no afirmativo.', 'Para efeito imediato, use o Switch.', 'Esta é a Checkbox v2 da biblioteca (baseui/checkbox-v2).']}
    />
  ),
  code: (v) =>
    example({
      from: 'checkbox-v2',
      imports: ['Checkbox'],
      extraImports: [useStateImport],
      setup: [state('checked', 'false')],
      body: jsx(
        'Checkbox',
        [{ text: 'checked={checked}' }, { text: 'onChange={(e) => setChecked(e.currentTarget.checked)}' }, str('labelPlacement', v.labelPlacement, 'right'), flag('isIndeterminate', v.isIndeterminate), flag('error', v.error), flag('disabled', v.disabled)],
        [text('label', v.label)],
      ),
    }),
  props: propTable<CheckboxProps>()([
    { name: 'checked', type: 'boolean', default: 'false', description: 'Marcada.' },
    { name: 'onChange', type: '(evento) => void', default: '—', description: 'Mudança.' },
    { name: 'isIndeterminate', type: 'boolean', default: 'false', description: 'Estado parcial.' },
    { name: 'labelPlacement', type: "'left' | 'right'", default: "'right'", description: 'Lado do texto.' },
    { name: 'error', type: 'boolean', default: 'false', description: 'Erro.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa.' },
  ]),
}
export default doc
