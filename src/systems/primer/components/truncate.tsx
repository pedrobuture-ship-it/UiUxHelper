import { Truncate } from '@primer/react'
import type { ComponentProps } from 'react'
import { flag, jsx, num, propTable, str, text } from '../../code'
import { bool, range, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Texto', 'feature/autenticacao-em-dois-fatores-com-aplicativo', { prop: 'children' }),
    range('maxWidth', 'Largura máxima', 125, [60, 400, 5]),
    bool('expandable', 'Expandir ao passar o mouse', false),
  ],
  // O Truncate herda o display do pai: num contêiner flex as reticências somem.
  Preview: ({ values }) => (
    <div style={{ maxWidth: '100%' }}>
      <Truncate title={String(values.label)} maxWidth={Number(values.maxWidth)} expandable={values.expandable as boolean}>
        {String(values.label)}
      </Truncate>
    </div>
  ),
  Usage: () => <Usage intro="Corta um texto longo com reticências." tips={['O title repete o texto completo.', 'Dentro de um contêiner flex ele herda o display e perde as reticências: envolva num div.', 'Não corte informação que a pessoa precisa para decidir.']} />,
  code: (v) =>
    example({
      imports: ['Truncate'],
      body: jsx('Truncate', [str('label', v.label, undefined, 'title'), num('maxWidth', v.maxWidth, 125), flag('expandable', v.expandable)], [text('label', v.label)]),
    }),
  props: propTable<ComponentProps<typeof Truncate>>()([
    { name: 'title', type: 'string', default: 'obrigatório', description: 'Texto completo.' },
    { name: 'maxWidth', type: 'number | string', default: '125', description: 'Largura antes de cortar.' },
    { name: 'expandable', type: 'boolean', default: 'false', description: 'Abre ao passar o mouse.' },
    { name: 'inline', type: 'boolean', default: 'false', description: 'Fica na linha do texto.' },
  ]),
}
export default doc
