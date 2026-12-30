import { Input, Label, type LabelProps } from '@fluentui/react-components'
import { example, flag, jsx, propTable, str, text } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'

const weights = [
  { value: 'regular', hint: 'O padrão.' },
  { value: 'semibold', hint: 'Destaca o rótulo, por exemplo num formulário longo.' },
]

const toProps = (v: Values) => ({
  weight: v.weight as LabelProps['weight'],
  size: v.size as LabelProps['size'],
  required: v.required as boolean,
  disabled: v.disabled as boolean,
})

const field = (label: string, id: string, placeholder?: string) => (
  <div className="stack">
    {label && <Label htmlFor={id}>{label}</Label>}
    <Input id={id} placeholder={placeholder} aria-label={label ? undefined : placeholder} />
  </div>
)

const doc: ComponentDoc = {
  controls: [
    { type: 'variant', key: 'weight', label: 'Peso', default: 'semibold', options: weights },
    { type: 'text', key: 'label', prop: 'children', label: 'Texto', default: 'Nome completo', hint: 'Frase curta, sem dois-pontos nem ponto final.' },
    {
      type: 'choice',
      key: 'size',
      label: 'Tamanho',
      default: 'medium',
      options: [
        { value: 'small', label: 'P' },
        { value: 'medium', label: 'M' },
        { value: 'large', label: 'G' },
      ],
    },
    { type: 'boolean', key: 'required', label: 'Obrigatório', default: false, hint: 'Asterisco nos campos obrigatórios.' },
    { type: 'boolean', key: 'disabled', label: 'Desativado', default: false, hint: 'Quando o campo também está desativado.' },
  ],

  Preview: ({ values }) => <Label {...toProps(values)}>{String(values.label)}</Label>,
  Sample: ({ option }) => <Label weight={option as LabelProps['weight']}>Rótulo</Label>,

  Usage: () => (
    <Usage
      intro={
        <>
          Use para <b>dar nome a um campo ou grupo</b>. Em formulários, prefira o <b>Field</b>, que já junta
          rótulo, campo e mensagem de erro.
        </>
      }
      sections={[
        {
          title: 'Rótulo ou placeholder',
          good: { caption: 'O nome continua visível depois de preencher.', node: field('E-mail', 'label-good') },
          bad: { caption: 'O placeholder some quando a pessoa digita.', node: field('', 'label-bad', 'E-mail') },
        },
      ]}
      tips={['Normalmente o rótulo fica acima do campo.', 'Rótulos quebram a linha; nunca são cortados.']}
    />
  ),

  code: (v) =>
    example({
      imports: ['Label'],
      body: jsx(
        'Label',
        [
          { text: 'htmlFor="campo"' },
          str('weight', v.weight, 'regular'),
          str('size', v.size, 'medium'),
          flag('required', v.required),
          flag('disabled', v.disabled),
        ],
        [text('label', v.label)],
      ),
    }),

  props: propTable<LabelProps>()([
    { name: 'htmlFor', type: 'string', default: '—', description: 'id do campo que o rótulo nomeia.' },
    { name: 'weight', type: "'regular' | 'semibold'", default: "'regular'", description: 'Peso do texto.' },
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", description: 'Tamanho.' },
    { name: 'required', type: 'boolean | Slot', default: 'false', description: 'Mostra o asterisco.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Aparência desativada.' },
  ]),
}

export default doc
