import { Field, SpinButton, type SpinButtonProps } from '@fluentui/react-components'
import { bool, choice, range, variant } from '../../controls'
import { example, flag, jsx, num, propTable, str } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'

const toProps = (v: Values): SpinButtonProps => ({
  appearance: v.appearance as SpinButtonProps['appearance'],
  size: v.size as SpinButtonProps['size'],
  step: Number(v.step),
  max: Number(v.max),
  disabled: v.disabled as boolean,
})

const doc: ComponentDoc = {
  controls: [
    variant('appearance', 'Aparência', 'outline', {
      outline: 'O padrão.',
      underline: 'Só a linha de baixo.',
      'filled-darker': 'Fundo mais escuro.',
      'filled-lighter': 'Fundo mais claro.',
    }),
    choice('step', 'Passo', '1', ['1', '5', '10']),
    range('max', 'Máximo', 30, [10, 100, 10], { hint: 'No limite, só o botão daquele lado é desativado.' }),
    choice('size', 'Tamanho', 'medium', [['small', 'P'], ['medium', 'M']]),
    bool('disabled', 'Desativado'),
  ],

  Preview: ({ values }) => (
    <Field label="Quantidade">
      <SpinButton {...toProps(values)} defaultValue={1} min={0} />
    </Field>
  ),
  Sample: ({ option }) => <SpinButton appearance={option as SpinButtonProps['appearance']} size="small" aria-label={option} defaultValue={1} style={{ width: 80 }} />,

  Usage: () => (
    <Usage
      intro={
        <>
          Para ajustar um número <b>em passos exatos</b>, num intervalo pequeno, como dias do mês. Intervalos
          enormes pedem <b>Input</b>; valores aproximados, <b>Slider</b>.
        </>
      }
      sections={[
        {
          title: 'Intervalo',
          good: { caption: 'Poucos passos até o valor.', node: <Field label="Parcelas"><SpinButton defaultValue={3} min={1} max={12} /></Field> },
          bad: { caption: 'Chegar ao ano clicando não faz sentido.', node: <Field label="Ano de nascimento"><SpinButton defaultValue={0} /></Field> },
        },
      ]}
      tips={['Se houver unidade, mostre no campo ("0 cm").', 'Page Up e Page Down andam em blocos; Home e End vão aos limites.']}
    />
  ),

  code: (v) =>
    example({
      imports: ['Field', 'SpinButton'],
      body: jsx(
        'Field',
        [{ text: 'label="Quantidade"' }],
        jsx('SpinButton', [
          str('appearance', v.appearance, 'outline'),
          { text: 'defaultValue={1}' },
          { text: 'min={0}' },
          num('max', v.max),
          num('step', v.step, 1),
          str('size', v.size, 'medium'),
          flag('disabled', v.disabled),
        ]),
      ),
    }),

  props: propTable<SpinButtonProps>()([
    { name: 'value', type: 'number | null', default: '—', description: 'Valor, quando controlado.' },
    { name: 'defaultValue', type: 'number | null', default: '0', description: 'Valor inicial.' },
    { name: 'min', type: 'number', default: '—', description: 'Mínimo.' },
    { name: 'max', type: 'number', default: '—', description: 'Máximo.' },
    { name: 'step', type: 'number', default: '1', description: 'Passo.' },
    { name: 'appearance', type: "'outline' | 'underline' | 'filled-darker' | 'filled-lighter'", default: "'outline'", description: 'Estilo visual.' },
    { name: 'size', type: "'small' | 'medium'", default: "'medium'", description: 'Tamanho.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativado.' },
  ]),
}

export default doc
