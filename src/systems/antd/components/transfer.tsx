import { Transfer, type TransferProps } from 'antd'
import { useState } from 'react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { disabledDoc, example, lines, statusControl, statusDoc } from '../kit'

const reports = ['Vendas', 'Estoque', 'Clientes', 'Devoluções', 'Comissões', 'Impostos', 'Entregas', 'Fornecedores'].map((title) => ({ key: title, title }))

function Demo({ values: v }: { values: Values }) {
  const [targetKeys, setTargetKeys] = useState<React.Key[]>(['Vendas', 'Estoque'])
  return (
    <div className="an-full" style={{ overflowX: 'auto' }}>
      <Transfer
        style={{ minWidth: 440, justifyContent: 'center' }}
        styles={{ section: { width: 200, height: 220 } }}
        dataSource={reports}
        targetKeys={targetKeys}
        onChange={(keys) => setTargetKeys(keys)}
        render={(item) => item.title}
        titles={v.titles ? ['Disponíveis', 'No painel'] : undefined}
        showSearch={v.showSearch as boolean}
        oneWay={v.oneWay as boolean}
        pagination={v.pagination ? { pageSize: 4 } : false}
        status={(v.status || undefined) as TransferProps['status']}
        disabled={v.disabled as boolean}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('titles', 'Títulos das colunas', true),
    bool('showSearch', 'Busca'),
    bool('oneWay', 'Só de ida', false, { hint: 'À direita, cada item só pode ser removido.' }),
    bool('pagination', 'Paginar'),
    statusControl(),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Duas colunas e setas para <b>passar itens</b> de um lado ao outro. É uma escolha múltipla com espaço para muita informação.</>}
      sections={[
        {
          title: 'Quando compensa',
          good: { caption: 'Muitos itens e a lista escolhida precisa ficar à vista.', node: <p>Permissões de um perfil, colunas de um relatório</p> },
          bad: { caption: 'Para poucas opções, caixas de seleção ocupam menos.', node: <p>3 canais de aviso em duas colunas</p> },
        },
      ]}
      tips={['É sempre controlado: guarde targetKeys no estado.', 'Em telas estreitas, considere um Select múltiplo.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Transfer'],
      extraImports: [line("import { useState } from 'react'")],
      setup: [
        ...lines(
          "const dados = [{ key: 'vendas', title: 'Vendas' }, { key: 'estoque', title: 'Estoque' }]",
          "const [targetKeys, setTargetKeys] = useState<React.Key[]>(['vendas'])",
          '',
        ),
      ],
      body: jsx('Transfer', [
        line('dataSource={dados}'),
        line('targetKeys={targetKeys}'),
        line('onChange={(chaves) => setTargetKeys(chaves)}'),
        line('render={(item) => item.title}'),
        !!v.titles && { key: 'titles', text: "titles={['Disponíveis', 'No painel']}" },
        flag('showSearch', v.showSearch),
        flag('oneWay', v.oneWay),
        !!v.pagination && { key: 'pagination', text: 'pagination={{ pageSize: 4 }}' },
        str('status', v.status, ''),
        flag('disabled', v.disabled),
      ]),
    }),
  props: propTable<TransferProps>()([
    { name: 'dataSource', type: '{ key, title, disabled }[]', default: '[]', description: 'Todos os itens.' },
    { name: 'targetKeys', type: 'React.Key[]', default: '[]', description: 'Os que estão à direita.' },
    { name: 'render', type: '(item) => ReactNode', default: '—', description: 'Como mostrar cada um.' },
    { name: 'titles', type: 'ReactNode[]', default: '—', description: 'Títulos das colunas.' },
    { name: 'showSearch', type: 'boolean | objeto', default: 'false', description: 'Busca em cada coluna.' },
    { name: 'oneWay', type: 'boolean', default: 'false', description: 'Mão única.' },
    { name: 'pagination', type: 'boolean | { pageSize }', default: 'false', description: 'Páginas.' },
    { name: 'onChange', type: '(targetKeys, direção, movidos) => void', default: '—', description: 'Passou itens.' },
    statusDoc,
    disabledDoc,
  ]),
}

export default doc
