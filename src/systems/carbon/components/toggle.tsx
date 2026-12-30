import { Toggle, type ToggleProps } from '@carbon/react'
import { flag, jsx, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    txt('labelText', 'Rótulo', 'Notificações'),
    txt('labelA', 'Texto desligado', 'Desligadas'),
    txt('labelB', 'Texto ligado', 'Ligadas'),
    choice('size', 'Tamanho', 'md', [['sm', 'Pequeno'], ['md', 'Padrão']]),
    bool('hideLabel', 'Esconder rótulo'),
    bool('readOnly', 'Só leitura'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div>
      <Toggle id="carbon-toggle" labelText={String(values.labelText)} labelA={String(values.labelA)} labelB={String(values.labelB)} size={values.size as ToggleProps['size']} hideLabel={values.hideLabel as boolean} readOnly={values.readOnly as boolean} disabled={values.disabled as boolean} defaultToggled />
    </div>
  ),
  Usage: () => (
    <Usage
      intro="Liga e desliga algo com efeito imediato. Se a mudança só vale depois de salvar, use Checkbox."
      sections={[
        {
          title: 'Efeito',
          good: { caption: 'Muda na hora.', node: <Toggle id="u1" labelText="Modo escuro" labelA="Não" labelB="Sim" /> },
          bad: { caption: 'Aceite de termos não é um interruptor.', node: <Toggle id="u2" labelText="Aceito os termos" labelA="Não" labelB="Sim" /> },
        },
      ]}
    />
  ),
  code: (v) => example({ imports: ['Toggle'], body: jsx('Toggle', [{ text: 'id="notificacoes"' }, str('labelText', v.labelText), str('labelA', v.labelA, 'Off'), str('labelB', v.labelB, 'On'), str('size', v.size, 'md'), flag('hideLabel', v.hideLabel), flag('readOnly', v.readOnly), flag('disabled', v.disabled)]) }),
  props: propTable<ToggleProps>()([
    { name: 'labelA', type: 'ReactNode', default: "'Off'", description: 'Texto desligado.' },
    { name: 'labelB', type: 'ReactNode', default: "'On'", description: 'Texto ligado.' },
    { name: 'toggled', type: 'boolean', default: '—', description: 'Estado (controlado).' },
    { name: 'onToggle', type: '(checked: boolean) => void', default: '—', description: 'Ao alternar.' },
    { name: 'size', type: "'sm' | 'md'", default: "'md'", description: 'Tamanho.' },
    { name: 'hideLabel', type: 'boolean', default: 'false', description: 'Rótulo só para leitor de tela.' },
  ]),
}
export default doc
