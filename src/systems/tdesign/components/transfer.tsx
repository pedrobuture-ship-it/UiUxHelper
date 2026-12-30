import { Transfer, type TransferProps, type TransferValue } from 'tdesign-react'
import { useState } from 'react'
import { flag, jsx, line, propTable, raw, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { disabledDoc, example, lines } from '../kit'

const DATA = ['Ana Lima', 'Bruno Reis', 'Carla Souza', 'Diego Alves', 'Elisa Prado', 'Fábio Nunes', 'Gina Melo'].map((label, i) => ({
  value: i + 1,
  label,
  disabled: i === 3,
}))

function Demo({ values: v }: { values: Values }) {
  const [value, setValue] = useState<TransferValue[]>([2])
  return (
    <div className="td-full" style={{ overflowX: 'auto' }}>
      <Transfer
        data={DATA}
        value={value}
        onChange={setValue}
        title={['Disponíveis', 'Na equipe']}
        search={v.search as boolean}
        showCheckAll={v.checkAll as boolean}
        pagination={v.pagination ? { pageSize: 4, theme: 'simple' } : undefined}
        targetSort={v.sort as TransferProps['targetSort']}
        direction={v.direction as TransferProps['direction']}
        disabled={v.disabled as boolean}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('search', 'Busca', false, { prop: 'search' }),
    bool('checkAll', 'Marcar todos', true, { prop: 'showCheckAll' }),
    bool('pagination', 'Paginar (4 por vez)', false, { prop: 'pagination' }),
    choice('sort', 'Ordem no destino', 'original', [['original', 'Original'], ['push', 'No fim'], ['unshift', 'No começo']], { prop: 'targetSort' }),
    choice('direction', 'Sentido', 'both', [['both', 'Ida e volta'], ['right', 'Só ida'], ['left', 'Só volta']], { prop: 'direction' }),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Transfer <b>separa um conjunto em dois grupos</b>, movendo itens de uma lista para a outra.</>}
      sections={[
        {
          title: 'Dois estados',
          good: { caption: 'Quem está fora e quem está na equipe, lado a lado.', node: <div style={{ transform: 'scale(0.75)', transformOrigin: 'top left', width: '133%', marginBottom: -80 }}><Transfer data={DATA.slice(0, 3)} defaultValue={[2]} /></div> },
          bad: { caption: 'Para marcar duas ou três opções, um grupo de caixas basta.', node: <div style={{ transform: 'scale(0.75)', transformOrigin: 'top left', width: '133%', marginBottom: -80 }}><Transfer data={['Sim', 'Não'].map((label) => ({ label, value: label }))} /></div> },
        },
      ]}
      tips={['Com muitos itens, ligue a busca ou a paginação.', 'Se os dados têm pais e filhos, dá para usar uma árvore dentro da lista.', 'Itens com texto longo quebram em mais de uma linha.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Transfer'],
      extraImports: [line("import { useState } from 'react'"), line("import type { TransferValue } from 'tdesign-react'")],
      setup: lines(
        "const data = ['Ana Lima', 'Bruno Reis', 'Carla Souza'].map((label, i) => ({ value: i + 1, label }))",
        'const [value, setValue] = useState<TransferValue[]>([2])',
      ),
      body: jsx('Transfer', [
        line('data={data}'),
        line('value={value}'),
        line('onChange={setValue}'),
        line("title={['Disponíveis', 'Na equipe']}"),
        flag('search', v.search),
        raw('checkAll', !v.checkAll, 'showCheckAll={false}'),
        raw('pagination', v.pagination, "pagination={{ pageSize: 4, theme: 'simple' }}"),
        str('sort', v.sort, 'original', 'targetSort'),
        str('direction', v.direction, 'both'),
        flag('disabled', v.disabled),
      ]),
    }),
  props: propTable<TransferProps>()([
    { name: 'data', type: 'DataOption[]', default: '[]', description: 'Todos os itens.' },
    { name: 'value', type: 'TransferValue[]', default: '[]', description: 'O que está no destino (ou defaultValue).' },
    { name: 'title', type: 'TNode[]', default: '—', description: 'Título de cada lista.' },
    { name: 'search', type: 'boolean | SearchOption', default: 'false', description: 'Campo de busca.' },
    { name: 'showCheckAll', type: 'boolean | boolean[]', default: 'true', description: 'Caixa de marcar todos.' },
    { name: 'pagination', type: 'PaginationProps', default: '—', description: 'Pagina cada lista.' },
    { name: 'targetSort', type: "'original' | 'push' | 'unshift'", default: "'original'", description: 'Onde entra o item movido.' },
    { name: 'direction', type: "'left' | 'right' | 'both'", default: "'both'", description: 'Sentidos permitidos.' },
    { name: 'transferItem', type: 'TNode', default: '—', description: 'Desenho próprio de cada item.' },
    { name: 'tree', type: '(tree) => TNode', default: '—', description: 'Lista em árvore.' },
    disabledDoc,
    { name: 'onChange', type: '(value, context) => void', default: '—', description: 'Moveu itens.' },
  ]),
}

export default doc
