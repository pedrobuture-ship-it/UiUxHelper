import { useState } from 'react'
import { PaymentCard, type PaymentCardProps } from 'baseui/payment-card'
import { flag, jsx, propTable, str } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { fieldSize, validation } from '../controls'
import { example, state, status, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState('')
  return (
    <div style={{ width: 300 }}>
      <PaymentCard aria-label="Número do cartão de teste" placeholder="4242 4242 4242 4242" value={value} onChange={(e) => setValue(e.currentTarget.value)} size={values.size as PaymentCardProps['size']} disabled={values.disabled as boolean} {...status(values.status)} />
      <p style={{ fontSize: 12, textAlign: 'center' }}>Demonstração: nada é enviado. Não digite um cartão de verdade.</p>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [fieldSize, validation, bool('disabled', 'Desativado')],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="Campo de número de cartão que separa os grupos e mostra a bandeira conforme a digitação." tips={['Valide no servidor: o formato não prova que o cartão existe.', 'Não guarde o número; use o seu provedor de pagamento.']} />,
  code: (v) =>
    example({
      from: 'payment-card',
      imports: ['PaymentCard'],
      extraImports: [useStateImport],
      setup: [state('value', "''")],
      body: jsx('PaymentCard', [{ text: 'value={value}' }, { text: 'onChange={(e) => setValue(e.currentTarget.value)}' }, str('size', v.size, 'default'), v.status !== 'none' && { key: 'status', text: String(v.status) }, flag('disabled', v.disabled)]),
    }),
  props: propTable<PaymentCardProps>()([
    { name: 'value', type: 'string', default: "''", description: 'Número.' },
    { name: 'onChange', type: '(evento) => void', default: '—', description: 'Digitação.' },
    { name: 'size', type: 'SIZE', default: "'default'", description: 'Altura.' },
  ]),
}
export default doc
