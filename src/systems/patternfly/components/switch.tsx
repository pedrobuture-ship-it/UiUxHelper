import { useState } from 'react'
import { Switch, type SwitchProps } from '@patternfly/react-core'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [on, setOn] = useState(true)
  const label = String(values.label)
  return (
    <Switch
      id="pf-switch-preview"
      label={label || undefined}
      aria-label={label ? undefined : 'Atualização automática'}
      isChecked={on}
      hasCheckIcon={values.hasCheckIcon as boolean}
      isReversed={values.isReversed as boolean}
      isDisabled={values.isDisabled as boolean}
      onChange={(_, v) => setOn(v)}
    />
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Rótulo', 'Atualização automática', { hint: 'O texto não muda entre ligado e desligado.' }),
    bool('hasCheckIcon', 'Ícone de marcado', false),
    bool('isReversed', 'Rótulo antes', false),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Switch <b>liga e desliga na hora</b>, como um interruptor. Se o valor só vale depois de salvar, use Checkbox.
        </>
      }
      sections={[
        {
          title: 'Rótulo',
          good: { caption: 'Nomeia o que se liga, e fica igual nos dois estados.', node: <Switch id="pf-sw-good" label="Modo de manutenção" defaultChecked /> },
          bad: { caption: 'Rótulo em forma de pergunta.', node: <Switch id="pf-sw-bad" label="Deseja ligar a manutenção?" /> },
        },
      ]}
      tips={['A mudança deve ter efeito imediato e, se falhar, voltar ao estado anterior com um aviso.', 'Sem rótulo visível, use aria-label.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Switch'],
      extraImports: [useStateImport],
      setup: [line('const [isChecked, setChecked] = useState(true)'), line('')],
      body: jsx('Switch', [
        { text: 'id="atualizacao"' },
        v.label ? str('label', v.label) : { key: 'label', text: 'aria-label="Atualização automática"' },
        { text: 'isChecked={isChecked}' },
        flag('hasCheckIcon', v.hasCheckIcon),
        flag('isReversed', v.isReversed),
        flag('isDisabled', v.isDisabled),
        { text: 'onChange={(_, checked) => setChecked(checked)}' },
      ]),
    }),
  props: propTable<SwitchProps>()([
    { name: 'id', type: 'string', default: 'gerado', description: 'Identificador.' },
    { name: 'label', type: 'ReactNode', default: '—', description: 'Rótulo.' },
    { name: 'isChecked', type: 'boolean', default: '—', description: 'Ligado.' },
    { name: 'onChange', type: '(event, checked) => void', default: '—', description: 'Ao alternar.' },
    { name: 'hasCheckIcon', type: 'boolean', default: 'false', description: 'Sinal de marcado quando ligado.' },
    { name: 'isReversed', type: 'boolean', default: 'false', description: 'Rótulo antes do interruptor.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa.' },
    { name: 'aria-label', type: 'string', default: '—', description: 'Nome quando não há rótulo.' },
  ]),
}

export default doc
