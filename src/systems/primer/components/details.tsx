import { Button, Details, Text, useDetails } from '@primer/react'
import type { ComponentProps } from 'react'
import { jsx, line, propTable } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

function Demo({ values }: { values: Values }) {
  const { getDetailsProps, open } = useDetails({ closeOnOutsideClick: values.outside as boolean, defaultOpen: values.open as boolean })
  return (
    <Details {...getDetailsProps()}>
      <Button as="summary">{open ? 'Ocultar' : String(values.label)}</Button>
      <div style={{ padding: '12px 0' }}>
        <Text>Assinatura verificada com a chave 4AEE18F83AFDEB23.</Text>
      </div>
    </Details>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Texto', 'Mostrar detalhes', { prop: false }),
    bool('open', 'Aberto no início', false, { prop: 'defaultOpen' }),
    bool('outside', 'Fecha ao clicar fora', false, { prop: 'closeOnOutsideClick' }),
  ],
  Preview: ({ values }) => <Demo key={`${values.open}-${values.outside}`} values={values} />,
  Usage: () => <Usage intro="O elemento details do navegador, com um gancho para controlar a abertura." tips={['Para conteúdo secundário, que a maioria não precisa ver.', 'Não esconda dentro dele algo necessário para concluir a tarefa.']} />,
  code: (v) =>
    example({
      imports: ['Button', 'Details', 'useDetails'],
      setup: [line(`const { getDetailsProps } = useDetails({${v.outside ? ' closeOnOutsideClick: true,' : ''}${v.open ? ' defaultOpen: true,' : ''} })`, v.outside ? 'outside' : 'open')],
      body: jsx('Details', [{ text: '{...getDetailsProps()}' }], [line(`<Button as="summary">{${JSON.stringify(v.label)}}</Button>`, 'label'), line('<div>Conteúdo</div>')]),
    }),
  props: propTable<ComponentProps<typeof Details>>()([
    { name: 'open', type: 'boolean', default: '—', description: 'Aberto.' },
    { name: 'onToggle', type: '(evento) => void', default: '—', description: 'Ao abrir ou fechar.' },
  ]),
}
export default doc
