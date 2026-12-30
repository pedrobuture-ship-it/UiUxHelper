import { Field, Input, type FieldProps } from '@fluentui/react-components'
import { bool, choice, PMG, txt, variant } from '../../controls'
import { example, flag, jsx, line, propTable, str } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'

const toProps = (v: Values): FieldProps => ({
  validationState: v.validationState as FieldProps['validationState'],
  orientation: v.orientation as FieldProps['orientation'],
  size: v.size as FieldProps['size'],
  label: String(v.label) || undefined,
  validationMessage: String(v.validationMessage) || undefined,
  hint: String(v.helper) || undefined,
  required: v.required as boolean,
})

const doc: ComponentDoc = {
  controls: [
    variant('validationState', 'Validação', 'error', {
      none: 'Mensagem neutra, sem ícone.',
      error: 'O valor impede o envio. Padrão quando há mensagem.',
      warning: 'Permite continuar, mas merece atenção.',
      success: 'Confirmação de que está certo.',
    }),
    txt('label', 'Rótulo', 'CPF'),
    txt('validationMessage', 'Mensagem', 'Digite os 11 números', { hint: 'Breve, dizendo como resolver.' }),
    txt('helper', 'Ajuda', 'Somente números', { prop: 'hint', hint: 'Sem ponto final.' }),
    choice('orientation', 'Disposição', 'vertical', [['vertical', 'Em cima', 'O padrão: mais fácil de ler.'], ['horizontal', 'Ao lado']]),
    choice('size', 'Tamanho', 'medium', PMG),
    bool('required', 'Obrigatório', false, { hint: 'Se todos forem obrigatórios, avise uma vez só, no formulário.' }),
  ],

  Preview: ({ values }) => (
    <Field className="wide" {...toProps(values)}>
      <Input />
    </Field>
  ),
  Sample: ({ option }) => (
    <Field validationState={option as FieldProps['validationState']} validationMessage="Aviso" size="small">
      <Input size="small" aria-label={option} style={{ width: 70 }} />
    </Field>
  ),

  Usage: () => (
    <Usage
      intro={
        <>
          Envolve um campo com <b>rótulo, ajuda e validação</b>. Serve para Input, Textarea, Select, Combobox,
          Checkbox, Radio group, Slider, Spin button e Switch.
        </>
      }
      sections={[
        {
          title: 'Mensagem de erro',
          good: { caption: 'Diz o que fazer.', node: <Field label="Senha" validationMessage="Use pelo menos 8 caracteres"><Input type="password" /></Field> },
          bad: { caption: 'Não ajuda a corrigir.', node: <Field label="Senha" validationMessage="Valor inválido"><Input type="password" /></Field> },
        },
      ]}
      tips={['Não use placeholder para informação essencial.', 'Campo desativado não desativa o rótulo nem a ajuda.']}
    />
  ),

  code: (v) =>
    example({
      imports: ['Field', 'Input'],
      body: jsx(
        'Field',
        [
          str('label', v.label, ''),
          str('validationState', v.validationState, v.validationMessage ? 'error' : 'none'),
          str('validationMessage', v.validationMessage, ''),
          str('helper', v.helper, '', 'hint'),
          str('orientation', v.orientation, 'vertical'),
          str('size', v.size, 'medium'),
          flag('required', v.required),
        ],
        [line('<Input />')],
      ),
    }),

  props: propTable<FieldProps>()([
    { name: 'label', type: 'Slot', default: '—', description: 'Rótulo.' },
    { name: 'validationState', type: "'error' | 'warning' | 'success' | 'none'", default: "'error' se houver mensagem", description: 'Tipo de validação.' },
    { name: 'validationMessage', type: 'Slot', default: '—', description: 'Mensagem de validação.' },
    { name: 'hint', type: 'Slot', default: '—', description: 'Texto de ajuda.' },
    { name: 'orientation', type: "'vertical' | 'horizontal'", default: "'vertical'", description: 'Posição do rótulo.' },
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", description: 'Tamanho do rótulo.' },
    { name: 'required', type: 'boolean', default: 'false', description: 'Mostra o asterisco.' },
  ]),
}

export default doc
