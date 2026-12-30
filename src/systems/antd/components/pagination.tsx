import { Pagination, type PaginationProps } from 'antd'
import { flag, jsx, line, num, propTable, str } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, sizeControl, sizeDoc } from '../kit'

const doc: ComponentDoc = {
  controls: [
    range('total', 'Total de itens', 85, [0, 500, 5]),
    range('pageSize', 'Itens por página', 10, [5, 50, 5], { prop: 'defaultPageSize' }),
    sizeControl(),
    choice('align', 'Alinhamento', 'center', [
      ['start', 'Início'],
      ['center', 'Centro'],
      ['end', 'Fim'],
    ]),
    bool('simple', 'Simples', false, { hint: 'Só página atual e setas, para pouco espaço.' }),
    bool('showSizeChanger', 'Trocar tamanho da página', false, { hint: 'Liga sozinho acima de 50 itens.' }),
    bool('showQuickJumper', 'Ir para a página'),
    bool('showTotal', 'Mostrar total'),
    bool('hideOnSinglePage', 'Esconder com uma página só'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values: v }) => (
    <div className="an-full">
      <Pagination
        key={`${v.pageSize}`}
        total={Number(v.total)}
        defaultPageSize={Number(v.pageSize)}
        size={v.size as PaginationProps['size']}
        align={v.align as PaginationProps['align']}
        simple={v.simple as boolean}
        showSizeChanger={v.showSizeChanger as boolean}
        showQuickJumper={v.showQuickJumper as boolean}
        showTotal={v.showTotal ? (total, [from, to]) => `${from}–${to} de ${total}` : undefined}
        hideOnSinglePage={v.hideOnSinglePage as boolean}
        disabled={v.disabled as boolean}
        style={{ flexWrap: 'wrap' }}
      />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={<>Divide uma lista longa em páginas, carregando uma de cada vez.</>}
      sections={[
        {
          title: 'Quando aparecer',
          good: {
            caption: 'Várias páginas, com o total para dar noção do tamanho.',
            node: <Pagination size="small" total={120} showTotal={(t) => `${t} pedidos`} showSizeChanger={false} />,
          },
          bad: { caption: 'Para meia dúzia de itens, a paginação só ocupa espaço.', node: <Pagination size="small" total={6} /> },
        },
      ]}
      tips={['Guarde a página atual no endereço, para voltar ao mesmo ponto.', 'Na tabela, o Table já traz a própria paginação.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Pagination'],
      body: jsx('Pagination', [
        line(`total={${v.total}}`, 'total'),
        num('pageSize', v.pageSize, 10, 'defaultPageSize'),
        str('size', v.size, 'medium'),
        str('align', v.align, ''),
        flag('simple', v.simple),
        flag('showSizeChanger', v.showSizeChanger),
        flag('showQuickJumper', v.showQuickJumper),
        !!v.showTotal && { key: 'showTotal', text: 'showTotal={(total, [from, to]) => `${from}–${to} de ${total}`}' },
        flag('hideOnSinglePage', v.hideOnSinglePage),
        flag('disabled', v.disabled),
      ]),
    }),
  props: propTable<PaginationProps>()([
    { name: 'total', type: 'number', default: '0', description: 'Total de itens (não de páginas).' },
    { name: 'current', type: 'number', default: '—', description: 'Página atual, controlada.' },
    { name: 'defaultPageSize', type: 'number', default: '10', description: 'Itens por página no início.' },
    { name: 'pageSizeOptions', type: 'number[]', default: '[10, 20, 50, 100]', description: 'Opções do seletor.' },
    sizeDoc,
    { name: 'align', type: "'start' | 'center' | 'end'", default: '—', description: 'Alinhamento.' },
    { name: 'simple', type: 'boolean | { readOnly }', default: '—', description: 'Versão compacta.' },
    { name: 'showSizeChanger', type: 'boolean | SelectProps', default: '—', description: 'Seletor de itens por página.' },
    { name: 'showQuickJumper', type: 'boolean | { goButton }', default: 'false', description: 'Campo para ir a uma página.' },
    { name: 'showTotal', type: '(total, range) => ReactNode', default: '—', description: 'Texto com o total.' },
    { name: 'hideOnSinglePage', type: 'boolean', default: 'false', description: 'Some quando há uma página.' },
    { name: 'onChange', type: '(page, pageSize) => void', default: '—', description: 'Mudou a página ou o tamanho.' },
  ]),
}

export default doc
