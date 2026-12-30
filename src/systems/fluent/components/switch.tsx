import { Switch, type SwitchProps } from '@fluentui/react-components'
import { bool, choice, txt, variant } from '../../controls'
import { example, flag, jsx, propTable, str } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'

const toProps = (v: Values): SwitchProps => ({
  defaultChecked: v.on as boolean,
  label: String(v.label) || undefined,
  labelPosition: v.labelPosition as SwitchProps['labelPosition'],
  size: v.size as SwitchProps['size'],
  disabled: v.disabled as boolean,
})

const doc: ComponentDoc = {
  controls: [
    variant('labelPosition', 'Posição do texto', 'after', {
      after: 'Texto depois, o padrão.',
      before: 'Texto antes, comum em listas de ajustes.',
      above: 'Texto em cima, em formulários.',
    }),
    txt('label', 'Texto', 'Modo escuro', { hint: 'Nome do ajuste, no positivo. Nada de "Ativar" ou pergunta.' }),
    bool('on', 'Ligado', true, { prop: 'defaultChecked' }),
    choice('size', 'Tamanho', 'medium', [['small', 'P'], ['medium', 'M']]),
    bool('disabled', 'Desativado'),
  ],

  Preview: ({ values }) => <Switch key={String(values.on)} {...toProps(values)} />,
  Sample: ({ option }) => <Switch defaultChecked label="Aa" labelPosition={option as SwitchProps['labelPosition']} />,

  Usage: () => (
    <Usage
      intro={
        <>
          Para <b>ligar ou desligar na hora</b>. Se a mudança só vale depois de salvar, use <b>Checkbox</b>.
        </>
      }
      sections={[
        {
          title: 'Texto',
          good: { caption: 'Nomeia o que está ligado.', node: <Switch defaultChecked label="Notificações" /> },
          bad: { caption: 'O verbo confunde: está ligado ou é para ligar?', node: <Switch defaultChecked label="Ativar notificações?" /> },
        },
      ]}
      tips={['Sem rótulo, só onde o contexto é óbvio, como no cabeçalho de uma tabela.']}
    />
  ),

  code: (v) =>
    example({
      imports: ['Switch'],
      body: jsx('Switch', [
        flag('on', v.on, 'defaultChecked'),
        str('label', v.label, ''),
        str('labelPosition', v.labelPosition, 'after'),
        str('size', v.size, 'medium'),
        flag('disabled', v.disabled),
      ]),
    }),

  props: propTable<SwitchProps>()([
    { name: 'checked', type: 'boolean', default: '—', description: 'Estado, quando controlado.' },
    { name: 'defaultChecked', type: 'boolean', default: 'false', description: 'Estado inicial.' },
    { name: 'label', type: 'Slot', default: '—', description: 'Nome do ajuste.' },
    { name: 'labelPosition', type: "'above' | 'after' | 'before'", default: "'after'", description: 'Posição do texto.' },
    { name: 'size', type: "'small' | 'medium'", default: "'medium'", description: 'Tamanho.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativado.' },
  ]),
}

export default doc
