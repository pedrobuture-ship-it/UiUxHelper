import { useState } from 'react'
import { Navigation, type NavigationProps } from 'baseui/side-navigation'
import { line, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, state, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [active, setActive] = useState('#viagens')
  return (
    <div style={{ width: 240 }}>
      <Navigation
        activeItemId={active}
        onChange={({ event, item }) => {
          event.preventDefault()
          if (item.itemId) setActive(item.itemId)
        }}
        items={[
          { title: 'Viagens', itemId: '#viagens' },
          { title: 'Conta', subNav: values.nested ? [{ title: 'Pagamento', itemId: '#pagamento' }, { title: 'Segurança', itemId: '#seguranca' }] : undefined, itemId: values.nested ? undefined : '#conta' },
          { title: 'Promoções', itemId: '#promocoes', disabled: values.disabled as boolean },
        ]}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [bool('nested', 'Segundo nível', true, { prop: 'subNav' }), bool('disabled', 'Item desativado')],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="Navegação lateral para áreas com muitas páginas, com até alguns níveis de profundidade." tips={['Mantenha a página atual sempre marcada.', 'Um título sem itemId é só um grupo.', 'Mais de dois níveis fica difícil de percorrer.']} />,
  code: (v) =>
    example({
      from: 'side-navigation',
      imports: ['Navigation'],
      extraImports: [useStateImport],
      setup: [state('active', "'#viagens'")],
      body: [
        line('<Navigation'),
        line('  activeItemId={active}'),
        line('  onChange={({ item }) => item.itemId && setActive(item.itemId)}'),
        line('  items={['),
        line("    { title: 'Viagens', itemId: '#viagens' },"),
        { key: 'nested', text: v.nested ? "    { title: 'Conta', subNav: [{ title: 'Pagamento', itemId: '#pagamento' }] }," : "    { title: 'Conta', itemId: '#conta' }," },
        { key: 'disabled', text: `    { title: 'Promoções', itemId: '#promocoes'${v.disabled ? ', disabled: true' : ''} },` },
        line('  ]}'),
        line('/>'),
      ],
    }),
  props: propTable<NavigationProps>()([
    { name: 'items', type: 'Item[]', default: 'obrigatório', description: 'title, itemId, subNav e disabled.' },
    { name: 'activeItemId', type: 'string', default: 'obrigatório', description: 'Item atual.' },
    { name: 'onChange', type: '({ item, event }) => void', default: '—', description: 'Escolha.' },
    { name: 'mapItem', type: '(item) => item', default: '—', description: 'Ajusta cada item antes de mostrar.' },
  ]),
}
export default doc
