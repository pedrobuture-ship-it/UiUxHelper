import { PasswordInput } from '@carbon/react'
import type { ComponentProps } from 'react'
import { flag, jsx, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = ComponentProps<typeof PasswordInput>

const doc: ComponentDoc = {
  controls: [txt('labelText', 'Rótulo', 'Senha'), choice('size', 'Tamanho', 'md', ['sm', 'md', 'lg']), bool('invalid', 'Erro'), bool('disabled', 'Desativado')],
  Preview: ({ values }) => (
    <div style={{ width: 280, maxWidth: '100%' }}>
      <PasswordInput id="carbon-password" labelText={String(values.labelText)} defaultValue="segredo123" size={values.size as Props['size']} invalid={values.invalid as boolean} invalidText="Senha incorreta" disabled={values.disabled as boolean} showPasswordLabel="Mostrar senha" hidePasswordLabel="Esconder senha" />
    </div>
  ),
  Usage: () => <Usage intro="Campo de senha com botão para mostrar o que foi digitado, o que reduz erro, principalmente no celular." tips={['Diga as regras antes, não só quando a pessoa erra.', 'Permita colar: gerenciadores de senha dependem disso.']} />,
  code: (v) => example({ imports: ['PasswordInput'], body: jsx('PasswordInput', [{ text: 'id="senha"' }, str('labelText', v.labelText), str('size', v.size, 'md'), v.invalid ? { key: 'invalid', text: 'invalid invalidText="Senha incorreta"' } : false, flag('disabled', v.disabled)]) }),
  props: propTable<Props>()([
    { name: 'labelText', type: 'ReactNode', default: 'obrigatório', description: 'Rótulo.' },
    { name: 'showPasswordLabel', type: 'string', default: "'Show password'", description: 'Dica do botão.' },
    { name: 'hidePasswordLabel', type: 'string', default: "'Hide password'", description: 'Dica quando visível.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Altura.' },
    { name: 'invalid', type: 'boolean', default: 'false', description: 'Estado de erro.' },
  ]),
}
export default doc
