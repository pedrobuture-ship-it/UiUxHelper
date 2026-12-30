import { Pagination, PaginationMini, type PaginationProps } from 'tdesign-react'
import { useState } from 'react'
import { flag, jsx, line, num, propTable, str } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'


function Demo({ values: v }: { values: Values }) {
  const [current, setCurrent] = useState(1)
  const [size, setSize] = useState(10)
  if (v.kind === 'mini') {
    return <PaginationMini variant="outline" size={v.size as 'small' | 'medium'} disabled={v.disabled as boolean} showCurrent={v.showCurrent as boolean} layout={v.layout as 'horizontal'} />
  }
  return (
    <div className="td-full" style={{ overflowX: 'auto' }}>
      <Pagination
        total={Number(v.total)}
        current={current}
        pageSize={size}
        onCurrentChange={setCurrent}
        onPageSizeChange={setSize}
        theme={v.theme as PaginationProps['theme']}
        size={v.size as PaginationProps['size']}
        maxPageBtn={Number(v.maxPageBtn)}
        pageEllipsisMode={v.ellipsis as PaginationProps['pageEllipsisMode']}
        showJumper={v.jumper as boolean}
        showPageSize={v.pageSize as boolean}
        showFirstAndLastPageBtn={v.firstLast as boolean}
        totalContent={v.totalContent as boolean}
        disabled={v.disabled as boolean}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('kind', 'Versão', 'full', [['full', 'Completa'], ['mini', 'Mini', 'PaginationMini: só anterior, atual e próximo.']], { prop: false }),
    range('total', 'Total de itens', 320, [0, 1000, 20]),
    choice('theme', 'Estilo', 'default', [['default', 'Botões de página'], ['simple', 'Simples']]),
    choice('size', 'Tamanho', 'medium', [['small', 'P'], ['medium', 'M']]),
    range('maxPageBtn', 'Botões de página', 5, [3, 10, 1]),
    choice('ellipsis', 'Reticências', 'mid', [['mid', 'No meio'], ['both-ends', 'Nas pontas']], { prop: 'pageEllipsisMode' }),
    bool('totalContent', 'Mostrar o total', true, { prop: 'totalContent' }),
    bool('pageSize', 'Itens por página', true, { prop: 'showPageSize' }),
    bool('jumper', 'Ir para a página', false, { prop: 'showJumper' }),
    bool('firstLast', 'Primeira e última', false, { prop: 'showFirstAndLastPageBtn' }),
    bool('showCurrent', 'Botão "atual" (mini)', true, { prop: 'showCurrent' }),
    choice('layout', 'Direção (mini)', 'horizontal', [['horizontal', 'Linha'], ['vertical', 'Coluna']], { prop: 'layout' }),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Pagination <b>divide muitos resultados</b> em páginas, em geral abaixo da tabela ou lista.</>}
      sections={[
        {
          title: 'Com o total',
          good: { caption: 'O total ajuda a decidir entre folhear e filtrar.', node: <Pagination total={96} showPageSize={false} size="small" maxPageBtn={3} /> },
          bad: { caption: 'Paginar uma lista que cabe numa tela só.', node: <Pagination total={4} showPageSize={false} size="small" totalContent={false} /> },
        },
      ]}
      tips={['Em espaço curto, use o estilo simples ou a versão mini.']}
    />
  ),
  code: (v) => {
    if (v.kind === 'mini') {
      return example({
        imports: ['PaginationMini'],
        body: jsx('PaginationMini', [
          line('variant="outline"', 'kind'),
          str('size', v.size, 'medium'),
          str('layout', v.layout, 'horizontal'),
          !v.showCurrent && line('showCurrent={false}', 'showCurrent'),
          flag('disabled', v.disabled),
        ]),
      })
    }
    return example({
      imports: ['Pagination'],
      body: jsx('Pagination', [
        line(`total={${v.total}}`, 'total'),
        str('theme', v.theme, 'default'),
        str('size', v.size, 'medium'),
        num('maxPageBtn', v.maxPageBtn, 10),
        str('ellipsis', v.ellipsis, 'mid', 'pageEllipsisMode'),
        !v.totalContent && line('totalContent={false}', 'totalContent'),
        !v.pageSize && line('showPageSize={false}', 'pageSize'),
        flag('jumper', v.jumper, 'showJumper'),
        flag('firstLast', v.firstLast, 'showFirstAndLastPageBtn'),
        flag('disabled', v.disabled),
      ]),
    })
  },
  props: propTable<PaginationProps>()([
    { name: 'total', type: 'number', default: '0', description: 'Total de itens.' },
    { name: 'current', type: 'number', default: '1', description: 'Página atual (ou defaultCurrent).' },
    { name: 'pageSize', type: 'number', default: '10', description: 'Itens por página (ou defaultPageSize).' },
    { name: 'theme', type: "'default' | 'simple'", default: "'default'", description: 'Botões numerados ou simples.' },
    { name: 'size', type: "'small' | 'medium'", default: "'medium'", description: 'Altura.' },
    { name: 'maxPageBtn', type: 'number', default: '10', description: 'Quantos números aparecem.' },
    { name: 'pageEllipsisMode', type: "'mid' | 'both-ends'", default: "'mid'", description: 'Posição das reticências.' },
    { name: 'totalContent', type: 'TNode', default: 'true', description: 'Texto do total; false esconde.' },
    { name: 'showPageSize', type: 'boolean', default: 'true', description: 'Seletor de itens por página.' },
    { name: 'showJumper', type: 'boolean', default: 'false', description: 'Campo para pular a uma página.' },
    { name: 'showFirstAndLastPageBtn', type: 'boolean', default: 'false', description: 'Botões para as pontas.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa tudo.' },
    { name: 'onCurrentChange', type: '(current, info) => void', default: '—', description: 'Trocou de página.' },
    { name: 'onPageSizeChange', type: '(size, info) => void', default: '—', description: 'Trocou o tamanho.' },
  ]),
}

export default doc
