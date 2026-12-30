import { TextInput, type TextInputProps } from '@carbon/react'
import { flag, jsx, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const toProps = (v: Values) => ({
  labelText: String(v.labelText),
  placeholder: String(v.placeholder),
  helperText: String(v.helperText),
  size: v.size as TextInputProps['size'],
  invalid: v.state === 'invalid',
  invalidText: 'Informe um e-mail válido, como nome@empresa.com',
  warn: v.state === 'warn',
  warnText: 'Esse domínio costuma ser um erro de digitação',
  disabled: v.state === 'disabled',
  readOnly: v.state === 'readonly',
})

const doc: ComponentDoc = {
  controls: [
    txt('labelText', 'Rótulo', 'E-mail'),
    txt('placeholder', 'Exemplo dentro do campo', 'nome@empresa.com'),
    txt('helperText', 'Ajuda', 'Usado para o acesso'),
    choice('state', 'Estado', 'normal', [['normal', 'Normal'], ['invalid', 'Erro'], ['warn', 'Aviso'], ['disabled', 'Desativado'], ['readonly', 'Só leitura']], { prop: false }),
    choice('size', 'Tamanho', 'md', ['sm', 'md', 'lg']),
    bool('inline', 'Rótulo ao lado'),
  ],
  Preview: ({ values }) => (
    <div style={{ width: values.inline ? 420 : 280, maxWidth: '100%' }}>
      <TextInput id="carbon-textinput" {...toProps(values)} inline={values.inline as boolean} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro="Uma linha de texto livre. Para várias linhas, TextArea; para senha, PasswordInput; para números, NumberInput."
      sections={[
        {
          title: 'Rótulo',
          good: { caption: 'Rótulo sempre visível; o exemplo só ilustra o formato.', node: <TextInput id="u-ok" labelText="CEP" placeholder="00000-000" /> },
          bad: { caption: 'Sem rótulo, o exemplo some ao digitar.', node: <TextInput id="u-no" labelText="CEP" hideLabel placeholder="CEP" /> },
        },
        {
          title: 'Mensagem de erro',
          good: { caption: 'Diz como consertar.', node: <TextInput id="u-e1" labelText="Senha" invalid invalidText="Use pelo menos 8 caracteres" /> },
          bad: { caption: 'Só acusa.', node: <TextInput id="u-e2" labelText="Senha" invalid invalidText="Valor inválido" /> },
        },
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['TextInput'],
      body: jsx('TextInput', [{ text: 'id="email"' }, str('labelText', v.labelText), str('placeholder', v.placeholder, ''), str('helperText', v.helperText, ''), str('size', v.size, 'md'), flag('inline', v.inline), v.state === 'invalid' && { key: 'state', text: 'invalid invalidText="Informe um e-mail válido"' }, v.state === 'warn' && { key: 'state', text: 'warn warnText="Confira o domínio"' }, flag('state', v.state === 'disabled', 'disabled'), flag('state', v.state === 'readonly', 'readOnly')]),
    }),
  props: propTable<TextInputProps>()([
    { name: 'id', type: 'string', default: 'obrigatório', description: 'Liga o rótulo ao campo.' },
    { name: 'labelText', type: 'ReactNode', default: 'obrigatório', description: 'Rótulo.' },
    { name: 'helperText', type: 'ReactNode', default: '—', description: 'Ajuda abaixo do campo.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Altura.' },
    { name: 'invalid', type: 'boolean', default: 'false', description: 'Mostra invalidText.' },
    { name: 'warn', type: 'boolean', default: 'false', description: 'Mostra warnText.' },
    { name: 'readOnly', type: 'boolean', default: 'false', description: 'Não editável, mas focável.' },
    { name: 'enableCounter', type: 'boolean', default: 'false', description: 'Contador, com maxCount.' },
  ]),
}
export default doc
