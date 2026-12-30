import { Field, Select, type SelectProps } from '@fluentui/react-components'
import { bool, choice, PMG, variant } from '../../controls'
import { example, flag, jsx, line, propTable, str } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'

const states = ['Paraná', 'Santa Catarina', 'Rio Grande do Sul', 'São Paulo']

const toProps = (v: Values): SelectProps => ({
  appearance: v.appearance as SelectProps['appearance'],
  size: v.size as SelectProps['size'],
  disabled: v.disabled as boolean,
})

const list = () => states.map((s) => <option key={s}>{s}</option>)

const doc: ComponentDoc = {
  controls: [
    variant('appearance', 'Aparência', 'outline', {
      outline: 'O padrão.',
      underline: 'Só a linha de baixo.',
      'filled-darker': 'Fundo mais escuro que a superfície.',
      'filled-lighter': 'Fundo mais claro que a superfície.',
    }),
    choice('size', 'Tamanho', 'medium', PMG),
    bool('disabled', 'Desativado'),
  ],

  Preview: ({ values }) => (
    <Field className="wide" label="Estado">
      <Select {...toProps(values)}>{list()}</Select>
    </Field>
  ),
  Sample: ({ option }) => (
    <Select appearance={option as SelectProps['appearance']} size="small" aria-label={option} style={{ width: 90 }}>
      <option>Item</option>
    </Select>
  ),

  Usage: () => (
    <Usage
      intro={
        <>
          Lista <b>nativa do navegador</b> para escolher uma opção entre quatro ou mais. Ótima em formulários e no
          celular. Para estilizar as opções, <b>Dropdown</b>; para digitar, <b>Combobox</b>.
        </>
      }
      sections={[
        {
          title: 'Quantidade',
          good: { caption: 'Várias opções justificam a lista.', node: <Field label="Estado"><Select>{list()}</Select></Field> },
          bad: { caption: 'Duas opções ficam melhores à vista.', node: <Field label="Aceita os termos?"><Select><option>Sim</option><option>Não</option></Select></Field> },
        },
      ]}
      tips={['A primeira opção aparece selecionada; troque com defaultValue.', 'Opções curtas e paralelas.']}
    />
  ),

  code: (v) =>
    example({
      imports: ['Field', 'Select'],
      body: jsx(
        'Field',
        [{ text: 'label="Estado"' }],
        jsx(
          'Select',
          [str('appearance', v.appearance, 'outline'), str('size', v.size, 'medium'), flag('disabled', v.disabled)],
          states.map((s) => line(`<option>${s}</option>`)),
        ),
      ),
    }),

  props: propTable<SelectProps>()([
    { name: 'appearance', type: "'outline' | 'underline' | 'filled-darker' | 'filled-lighter'", default: "'outline'", description: 'Estilo visual.' },
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", description: 'Tamanho.' },
    { name: 'value', type: 'string', default: '—', description: 'Valor, quando controlado.' },
    { name: 'defaultValue', type: 'string', default: '—', description: 'Valor inicial.' },
    { name: 'onChange', type: '(ev, data) => void', default: '—', description: 'Chamado quando muda.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativado.' },
  ]),
}

export default doc
