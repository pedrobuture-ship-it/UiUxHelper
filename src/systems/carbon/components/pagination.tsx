import { Pagination, type PaginationProps } from '@carbon/react'
import { useState } from 'react'
import { flag, jsx, num, propTable, str } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

function Demo({ values }: { values: Values }) {
  const [state, setState] = useState({ page: 1, pageSize: 10 })
  return (
    <div style={{ width: '100%', maxWidth: 560 }}>
      <Pagination page={state.page} pageSize={state.pageSize} pageSizes={[10, 20, 50]} totalItems={Number(values.totalItems)} onChange={setState} size={values.size as PaginationProps['size']} pagesUnknown={values.pagesUnknown as boolean} disabled={values.disabled as boolean} itemsPerPageText="Por página" itemRangeText={(a, b, t) => `${a}–${b} de ${t}`} pageRangeText={(_, t) => `de ${t}`} />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [range('totalItems', 'Total de itens', 103, [10, 500, 1]), choice('size', 'Tamanho', 'md', ['sm', 'md', 'lg']), bool('pagesUnknown', 'Total desconhecido'), bool('disabled', 'Desativado')],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="Divide uma lista longa em páginas, com escolha de quantos itens ver. Costuma fechar uma DataTable." tips={['Os textos vêm em inglês; traduza com itemsPerPageText, itemRangeText e pageRangeText.', 'Volte à página 1 quando o filtro mudar.']} />,
  code: (v) => example({ imports: ['Pagination'], body: jsx('Pagination', [{ text: 'page={1}' }, { text: 'pageSizes={[10, 20, 50]}' }, num('totalItems', v.totalItems), str('size', v.size, 'md'), flag('pagesUnknown', v.pagesUnknown), flag('disabled', v.disabled), { text: 'onChange={({ page, pageSize }) => buscar(page, pageSize)}' }]), setup: [{ text: 'const buscar = (pagina: number, itens: number) => console.log(pagina, itens)' }] }),
  props: propTable<PaginationProps>()([
    { name: 'totalItems', type: 'number', default: '—', description: 'Total de registros.' },
    { name: 'pageSizes', type: 'number[]', default: 'obrigatório', description: 'Opções por página.' },
    { name: 'page', type: 'number', default: '1', description: 'Página atual.' },
    { name: 'onChange', type: '({ page, pageSize }) => void', default: '—', description: 'Ao mudar.' },
    { name: 'pagesUnknown', type: 'boolean', default: 'false', description: 'Quando não se sabe o total.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Altura.' },
  ]),
}
export default doc
