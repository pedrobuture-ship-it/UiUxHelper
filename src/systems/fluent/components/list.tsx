import { List, ListItem, type ListProps } from '@fluentui/react-components'
import { choice, range } from '../../controls'
import { example, jsx, line, propTable, str } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'

const tasks = ['Trocar o HD', 'Limpar o gabinete', 'Instalar o sistema', 'Fazer backup', 'Testar a rede', 'Entregar ao cliente']

const toProps = (v: Values): ListProps => ({
  selectionMode: v.selectionMode === 'none' ? undefined : (v.selectionMode as 'single' | 'multiselect'),
  navigationMode: v.navigationMode as ListProps['navigationMode'],
})

const doc: ComponentDoc = {
  controls: [
    choice('selectionMode', 'Seleção', 'multiselect', [['none', 'Nenhuma', 'Só para ler.'], ['single', 'Uma'], ['multiselect', 'Várias', 'O clique no item marca ou desmarca.']]),
    choice('navigationMode', 'Teclado', 'items', [['items', 'Por item', 'Setas andam entre os itens.'], ['composite', 'Composto', 'Seta direita entra nas ações do item.']]),
    range('count', 'Itens', 4, [2, 6, 1], { prop: false }),
  ],

  Preview: ({ values }) => (
    <List key={String(values.selectionMode)} {...toProps(values)} aria-label="Tarefas" className="wide">
      {tasks.slice(0, Number(values.count)).map((t) => (
        <ListItem key={t} value={t} aria-label={t}>
          {t}
        </ListItem>
      ))}
    </List>
  ),

  Usage: () => (
    <Usage
      intro={
        <>
          Uma <b>coleção de itens parecidos</b>, empilhados para passar o olho. Com colunas, use <b>Table</b> ou{' '}
          <b>DataGrid</b>; com hierarquia, <b>Tree</b>.
        </>
      }
      sections={[
        {
          title: 'Texto dos itens',
          good: { caption: 'Mesma construção, sem pontuação no fim.', node: <List><ListItem>Fazer backup</ListItem><ListItem>Testar a rede</ListItem></List> },
          bad: { caption: 'Formas diferentes e ponto e vírgula.', node: <List><ListItem>backup;</ListItem><ListItem>Depois testamos a rede, e</ListItem></List> },
        },
      ]}
      tips={['Introduza a lista com um título ou frase.', 'Sem itens vazios ou desativados.', 'Numere quando a ordem importar.']}
    />
  ),

  code: (v) =>
    example({
      imports: ['List', 'ListItem'],
      body: jsx(
        'List',
        [str('selectionMode', v.selectionMode, 'none'), str('navigationMode', v.navigationMode, 'items'), { text: 'aria-label="Tarefas"' }],
        tasks.slice(0, Number(v.count)).map((t) => line(`<ListItem value="${t}" aria-label="${t}">${t}</ListItem>`, 'count')),
      ),
    }),

  props: propTable<ListProps>()([
    { name: 'selectionMode', type: "'single' | 'multiselect'", default: '—', description: 'Permite selecionar.' },
    { name: 'selectedItems', type: '(string | number)[]', default: '—', description: 'Seleção, quando controlada.' },
    { name: 'onSelectionChange', type: '(ev, data) => void', default: '—', description: 'Chamado ao selecionar.' },
    { name: 'navigationMode', type: "'items' | 'composite'", default: "'items'", description: 'Navegação por teclado.' },
  ]),
}

export default doc
