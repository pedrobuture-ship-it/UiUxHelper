import { Text, ToggleSwitch, type ToggleSwitchProps } from '@primer/react'
import { useState } from 'react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

function Demo({ values }: { values: Values }) {
  const [on, setOn] = useState(true)
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
      <Text id="rotulo-wiki" weight="semibold">Wiki</Text>
      <ToggleSwitch
        aria-labelledby="rotulo-wiki"
        checked={on}
        onClick={() => setOn(!on)}
        size={values.size as ToggleSwitchProps['size']}
        statusLabelPosition={values.position as ToggleSwitchProps['statusLabelPosition']}
        buttonLabelOn="Ligado"
        buttonLabelOff="Desligado"
        loading={values.loading as boolean}
        loadingLabel="Salvando"
        disabled={values.disabled as boolean}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('size', 'Tamanho', 'medium', [['small', 'P'], ['medium', 'M']]),
    choice('position', 'Texto do estado', 'start', [['start', 'Antes'], ['end', 'Depois']], { prop: 'statusLabelPosition' }),
    bool('loading', 'Salvando', false, { prop: 'loading' }),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="Liga ou desliga algo na hora, sem botão de salvar." tips={['Não misture com um formulário que tem Salvar.', 'O rótulo não muda com o estado.', 'Se a gravação falhar, volte o interruptor e explique.']} />,
  code: (v) =>
    example({
      imports: ['Text', 'ToggleSwitch'],
      body: [
        line('<>'),
        line('  <Text id="rotulo-wiki">Wiki</Text>'),
        ...jsx('ToggleSwitch', [{ text: 'aria-labelledby="rotulo-wiki"' }, str('size', v.size, 'medium'), str('position', v.position, 'start', 'statusLabelPosition'), { text: 'buttonLabelOn="Ligado"' }, { text: 'buttonLabelOff="Desligado"' }, flag('loading', v.loading), flag('disabled', v.disabled)]).map((l) => ({ ...l, text: `  ${l.text}` })),
        line('</>'),
      ],
    }),
  props: propTable<ToggleSwitchProps>()([
    { name: 'aria-labelledby', type: 'string', default: 'obrigatório', description: 'Id do rótulo.' },
    { name: 'checked', type: 'boolean', default: '—', description: 'Ligado (controlado).' },
    { name: 'defaultChecked', type: 'boolean', default: '—', description: 'Ligado no início.' },
    { name: 'onChange', type: '(ligado: boolean) => void', default: '—', description: 'Ao mudar.' },
    { name: 'size', type: "'small' | 'medium'", default: "'medium'", description: 'Tamanho.' },
    { name: 'statusLabelPosition', type: "'start' | 'end'", default: "'start'", description: 'Lado do texto do estado.' },
    { name: 'buttonLabelOn', type: 'string', default: "'On'", description: 'Texto quando ligado: traduza.' },
    { name: 'buttonLabelOff', type: 'string', default: "'Off'", description: 'Texto quando desligado.' },
    { name: 'loading', type: 'boolean', default: 'false', description: 'Gravando.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa.' },
  ]),
}
export default doc
