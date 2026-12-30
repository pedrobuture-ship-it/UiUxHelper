import { Field, Textarea, type TextareaProps } from '@fluentui/react-components'
import { bool, choice, PMG, txt, variant } from '../../controls'
import { example, flag, jsx, propTable, str } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'

const toProps = (v: Values): TextareaProps => ({
  appearance: v.appearance as TextareaProps['appearance'],
  size: v.size as TextareaProps['size'],
  resize: v.resize as TextareaProps['resize'],
  placeholder: String(v.placeholder) || undefined,
  disabled: v.disabled as boolean,
})

const doc: ComponentDoc = {
  controls: [
    variant('appearance', 'Aparência', 'outline', {
      outline: 'O padrão.',
      'filled-darker': 'Fundo mais escuro que a superfície.',
      'filled-lighter': 'Fundo mais claro que a superfície.',
    }),
    txt('placeholder', 'Placeholder', 'Ex.: o computador não liga', { hint: 'Exemplo curto, sem ponto.' }),
    choice('resize', 'Redimensionar', 'vertical', [['none', 'Não'], ['vertical', 'Altura'], ['horizontal', 'Largura'], ['both', 'Ambos']], { hint: 'Puxe o canto do resultado para testar.' }),
    choice('size', 'Tamanho', 'medium', PMG),
    bool('disabled', 'Desativado'),
  ],

  Preview: ({ values }) => (
    <Field className="wide" label="Descreva o problema">
      <Textarea {...toProps(values)} />
    </Field>
  ),
  Sample: ({ option }) => <Textarea appearance={option as TextareaProps['appearance']} size="small" aria-label={option} style={{ width: 90 }} />,

  Usage: () => (
    <Usage
      intro={
        <>
          Para <b>textos longos</b>, como um comentário. Se cabe em uma linha, use <b>Input</b>.
        </>
      }
      sections={[
        {
          title: 'Instruções',
          good: { caption: 'A instrução continua visível enquanto se digita.', node: <Field label="Comentário" hint="Até 500 caracteres"><Textarea /></Field> },
          bad: { caption: 'Some assim que a pessoa começa a escrever.', node: <Textarea aria-label="Comentário" placeholder="Comentário, até 500 caracteres" /> },
        },
      ]}
      tips={['Dimensione pela quantidade de texto esperada.', 'Sem resize, o texto extra rola.']}
    />
  ),

  code: (v) =>
    example({
      imports: ['Field', 'Textarea'],
      body: jsx(
        'Field',
        [{ text: 'label="Descreva o problema"' }],
        jsx('Textarea', [
          str('appearance', v.appearance, 'outline'),
          str('placeholder', v.placeholder, ''),
          str('resize', v.resize, 'none'),
          str('size', v.size, 'medium'),
          flag('disabled', v.disabled),
        ]),
      ),
    }),

  props: propTable<TextareaProps>()([
    { name: 'appearance', type: "'outline' | 'filled-darker' | 'filled-lighter'", default: "'outline'", description: 'Estilo visual.' },
    { name: 'resize', type: "'none' | 'vertical' | 'horizontal' | 'both'", default: "'none'", description: 'Se a pessoa pode redimensionar.' },
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", description: 'Tamanho.' },
    { name: 'placeholder', type: 'string', default: '—', description: 'Dica.' },
    { name: 'value', type: 'string', default: '—', description: 'Valor, quando controlado.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativado.' },
  ]),
}

export default doc
