import { useState } from 'react'
import { Form, FormGroup, FormHelperText, HelperText, HelperTextItem, TextInput, type HelperTextItemProps } from '@patternfly/react-core'
import { CheckCircleIcon, ExclamationCircleIcon } from '@patternfly/react-icons'
import { line, propTable } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [password, setPassword] = useState('')
  const [left, setLeft] = useState(false)
  const rules: [string, boolean][] = [
    [`Pelo menos ${values.min} caracteres`, password.length >= Number(values.min)],
    ...(values.number ? ([['Um número', /\d/.test(password)]] as [string, boolean][]) : []),
    ...(values.upper ? ([['Uma letra maiúscula', /[A-ZÀ-Ý]/.test(password)]] as [string, boolean][]) : []),
  ]
  return (
    <Form onSubmit={(e) => e.preventDefault()}>
      <FormGroup label="Nova senha" isRequired fieldId="pf-password">
        <TextInput id="pf-password" type="password" autoComplete="new-password" value={password} onChange={(_, v) => setPassword(v)} onBlur={() => setLeft(true)} />
        <FormHelperText>
          <HelperText component="ul" aria-label="Requisitos da senha">
            {rules.map(([label, ok]) => {
              const variant: HelperTextItemProps['variant'] = ok ? 'success' : left && password ? 'error' : 'indeterminate'
              return (
                <HelperTextItem key={label} component="li" variant={variant} icon={ok ? <CheckCircleIcon /> : variant === 'error' ? <ExclamationCircleIcon /> : undefined} screenReaderText={ok ? 'atendido' : 'pendente'}>
                  {label}
                </HelperTextItem>
              )
            })}
          </HelperText>
        </FormHelperText>
      </FormGroup>
    </Form>
  )
}

const doc: ComponentDoc = {
  controls: [
    range('min', 'Tamanho mínimo', 8, [6, 16, 1], { prop: false }),
    bool('number', 'Exigir número', true, { prop: false }),
    bool('upper', 'Exigir maiúscula', true, { prop: false }),
  ],
  Preview: ({ values }) => (
    <div className="ptf-field">
      <Demo values={values} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Padrão que mostra os <b>requisitos da senha em tempo real</b>, com o estado de cada um. Monta-se com TextInput
          e HelperText.
        </>
      }
      sections={[
        {
          title: 'Quando avisar',
          good: { caption: 'Os requisitos aparecem antes de digitar.', node: <Demo values={{ min: 8, number: true }} /> },
          bad: { caption: 'Só depois de enviar a pessoa descobre a regra.', node: <HelperText><HelperTextItem variant="error" screenReaderText="erro">Senha inválida.</HelperTextItem></HelperText> },
        },
      ]}
      tips={['Use ícone e texto além da cor.', 'Permita colar e usar gerenciador de senhas.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['FormGroup', 'FormHelperText', 'HelperText', 'HelperTextItem', 'TextInput'],
      extraImports: [useStateImport, icons('CheckCircleIcon')],
      setup: [line("const [password, setPassword] = useState('')"), line(`const long = password.length >= ${v.min}`, 'min'), ...(v.number ? [line('const hasNumber = /\\d/.test(password)', 'number')] : []), ...(v.upper ? [line('const hasUpper = /[A-Z]/.test(password)', 'upper')] : []), line('')],
      body: [
        line('<FormGroup label="Nova senha" fieldId="senha">'),
        line('  <TextInput id="senha" type="password" value={password} onChange={(_, v) => setPassword(v)} />'),
        line('  <FormHelperText>'),
        line('    <HelperText component="ul">'),
        line(`      <HelperTextItem component="li" variant={long ? 'success' : 'indeterminate'} icon={long ? <CheckCircleIcon /> : undefined} screenReaderText={long ? 'atendido' : 'pendente'}>`, 'min'),
        line(`        Pelo menos ${v.min} caracteres`, 'min'),
        line('      </HelperTextItem>'),
        ...(v.number ? [line("      <HelperTextItem component=\"li\" variant={hasNumber ? 'success' : 'indeterminate'} screenReaderText={hasNumber ? 'atendido' : 'pendente'}>Um número</HelperTextItem>", 'number')] : []),
        ...(v.upper ? [line("      <HelperTextItem component=\"li\" variant={hasUpper ? 'success' : 'indeterminate'} screenReaderText={hasUpper ? 'atendido' : 'pendente'}>Uma letra maiúscula</HelperTextItem>", 'upper')] : []),
        line('    </HelperText>'),
        line('  </FormHelperText>'),
        line('</FormGroup>'),
      ],
    }),
  props: propTable<HelperTextItemProps>()([
    { name: 'variant', type: "'default' | 'indeterminate' | 'warning' | 'success' | 'error'", default: "'default'", description: 'Estado de cada requisito.' },
    { name: 'icon', type: 'ReactNode', default: 'conforme o estado', description: 'Ícone do estado.' },
    { name: 'component', type: "'div' | 'li'", default: "'div'", description: 'Item de lista.' },
    { name: 'screenReaderText', type: 'string', default: "'{estado} status;'", description: 'Estado em texto para leitores de tela.' },
  ]),
}

export default doc
