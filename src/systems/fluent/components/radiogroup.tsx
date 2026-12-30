import { Field, Radio, RadioGroup, type RadioGroupProps } from '@fluentui/react-components'
import { bool, range, txt, variant } from '../../controls'
import { example, flag, jsx, line, propTable, str } from '../../code'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'

const items = ['Pix', 'Cartão', 'Boleto', 'Dinheiro', 'Transferência']

function Group({ layout, label, count = 3, disabled, required }: { layout: RadioGroupProps['layout']; label?: string; count?: number; disabled?: boolean; required?: boolean }) {
  return (
    <Field label={label} required={required}>
      <RadioGroup layout={layout} disabled={disabled} defaultValue={items[0]}>
        {items.slice(0, count).map((item) => (
          <Radio key={item} value={item} label={item} />
        ))}
      </RadioGroup>
    </Field>
  )
}

const doc: ComponentDoc = {
  controls: [
    variant('layout', 'Disposição', 'vertical', {
      vertical: 'O preferido: mais fácil de ler e de traduzir.',
      horizontal: 'Para telas apertadas, com o texto ao lado.',
      'horizontal-stacked': 'Em linha, com o texto embaixo de cada opção.',
    }),
    txt('label', 'Rótulo do grupo', 'Forma de pagamento', { hint: 'Sem dois-pontos.' }),
    range('count', 'Opções', 3, [2, 5, 1], { prop: false, hint: 'Até cinco. Mais que isso, use Dropdown.' }),
    bool('required', 'Obrigatório'),
    bool('disabled', 'Desativado'),
  ],

  Preview: ({ values }) => (
    <Group layout={values.layout as RadioGroupProps['layout']} label={String(values.label)} count={Number(values.count)} disabled={values.disabled as boolean} required={values.required as boolean} />
  ),
  Sample: ({ option }) => (
    <RadioGroup layout={option as RadioGroupProps['layout']} defaultValue="a" aria-label={option}>
      <Radio value="a" label="A" />
      <Radio value="b" label="B" />
    </RadioGroup>
  ),

  Usage: () => (
    <Usage
      intro={
        <>
          Para <b>escolher uma única opção</b> entre poucas, todas visíveis. Para várias, <b>Checkbox</b>; para
          ligar e desligar na hora, <b>Switch</b>.
        </>
      }
      sections={[
        {
          title: 'Valor inicial',
          good: { caption: 'A opção mais provável vem primeiro e marcada.', node: <Group layout="vertical" label="Entrega" count={2} /> },
          bad: {
            caption: 'Sem nada marcado, a pessoa precisa decidir do zero.',
            node: (
              <RadioGroup aria-label="Entrega">
                <Radio value="a" label="Retirar na loja" />
                <Radio value="b" label="Receber em casa" />
              </RadioGroup>
            ),
          },
        },
      ]}
      tips={['Nunca corte o texto de uma opção com reticências.', 'Se for possível não escolher, ofereça "Nenhuma".']}
    />
  ),

  code: (v) =>
    example({
      imports: ['Field', 'Radio', 'RadioGroup'],
      body: jsx(
        'Field',
        [str('label', v.label, ''), flag('required', v.required)],
        jsx(
          'RadioGroup',
          [str('layout', v.layout, 'vertical'), flag('disabled', v.disabled), { text: 'defaultValue="Pix"' }],
          items.slice(0, Number(v.count)).map((i) => line(`<Radio value="${i}" label="${i}" />`, 'count')),
        ),
      ),
    }),

  props: propTable<RadioGroupProps>()([
    { name: 'layout', type: "'vertical' | 'horizontal' | 'horizontal-stacked'", default: "'vertical'", description: 'Como as opções se distribuem.' },
    { name: 'value', type: 'string', default: '—', description: 'Opção marcada, quando controlado.' },
    { name: 'defaultValue', type: 'string', default: '—', description: 'Opção marcada no início.' },
    { name: 'onChange', type: '(ev, data) => void', default: '—', description: 'Chamado quando a escolha muda.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa o grupo.' },
    { name: 'required', type: 'boolean', default: 'false', description: 'Escolha obrigatória.' },
  ]),
}

export default doc
