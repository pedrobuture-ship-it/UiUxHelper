import { Checkbox, type CheckboxProps } from '@fluentui/react-components'
import { bool, choice, txt, variant } from '../../controls'
import { example, flag, jsx, propTable, raw, str } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'

const initial = (v: unknown) => (v === 'mixed' ? ('mixed' as const) : v === 'true')

const toProps = (v: Values): CheckboxProps => ({
  defaultChecked: initial(v.checked),
  label: String(v.label),
  size: v.size as CheckboxProps['size'],
  shape: v.shape as CheckboxProps['shape'],
  labelPosition: v.labelPosition as CheckboxProps['labelPosition'],
  disabled: v.disabled as boolean,
  required: v.required as boolean,
})

const doc: ComponentDoc = {
  controls: [
    variant('checked', 'Estado inicial', 'true', {
      false: 'Desmarcada, o padrão.',
      true: 'Marcada.',
      mixed: 'Parcial: um item "pai" quando só parte dos filhos está marcada.',
    }, { prop: 'defaultChecked' }),
    txt('label', 'Texto', 'Receber novidades por e-mail', { hint: 'Frase curta, sem negação: marcado deve significar "sim".' }),
    choice('size', 'Tamanho', 'medium', [['medium', 'M'], ['large', 'G']]),
    choice('shape', 'Formato', 'square', [['square', 'Quadrado'], ['circular', 'Redondo']]),
    choice('labelPosition', 'Posição do texto', 'after', [['after', 'Depois'], ['before', 'Antes']]),
    bool('required', 'Obrigatório'),
    bool('disabled', 'Desativado'),
  ],

  // A chave recria o componente quando o estado inicial muda.
  Preview: ({ values }) => <Checkbox key={String(values.checked)} {...toProps(values)} />,
  Sample: ({ option }) => <Checkbox defaultChecked={initial(option)} aria-label={option} />,

  Usage: () => (
    <Usage
      intro={
        <>
          Para <b>escolher várias opções</b>, ou um único sim/não que só vale depois de enviar. Se o efeito é
          imediato, use <b>Switch</b>; para uma opção só, <b>Radio group</b>.
        </>
      }
      sections={[
        {
          title: 'Texto',
          good: { caption: 'Marcar significa aceitar.', node: <Checkbox label="Enviar notificações" /> },
          bad: { caption: 'Com negação, marcar vira um enigma.', node: <Checkbox label="Não quero deixar de receber" /> },
        },
      ]}
      tips={[
        'Grupos com até cerca de 7 opções; acima disso, divida ou use Dropdown.',
        'Um grupo precisa de um rótulo próprio (o Field faz isso).',
      ]}
    />
  ),

  code: (v) =>
    example({
      imports: ['Checkbox'],
      body: jsx('Checkbox', [
        raw('checked', v.checked !== 'false', v.checked === 'mixed' ? 'defaultChecked="mixed"' : 'defaultChecked'),
        str('label', v.label),
        str('size', v.size, 'medium'),
        str('shape', v.shape, 'square'),
        str('labelPosition', v.labelPosition, 'after'),
        flag('required', v.required),
        flag('disabled', v.disabled),
      ]),
    }),

  props: propTable<CheckboxProps>()([
    { name: 'checked', type: "boolean | 'mixed'", default: '—', description: 'Estado, quando controlado.' },
    { name: 'defaultChecked', type: "boolean | 'mixed'", default: 'false', description: 'Estado inicial.' },
    { name: 'label', type: 'Slot', default: '—', description: 'Texto ligado à caixa.' },
    { name: 'labelPosition', type: "'before' | 'after'", default: "'after'", description: 'Lado do texto.' },
    { name: 'size', type: "'medium' | 'large'", default: "'medium'", description: 'Tamanho.' },
    { name: 'shape', type: "'square' | 'circular'", default: "'square'", description: 'Formato da caixa.' },
    { name: 'required', type: 'boolean', default: 'false', description: 'Obrigatória.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativada.' },
  ]),
}

export default doc
