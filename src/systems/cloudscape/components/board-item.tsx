import Board from '@cloudscape-design/board-components/board'
import BoardItem, { type BoardItemProps } from '@cloudscape-design/board-components/board-item'
import ButtonDropdown from '@cloudscape-design/components/button-dropdown'
import Header from '@cloudscape-design/components/header'
import Link from '@cloudscape-design/components/link'
import { propTable } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { boardStrings, itemStrings, type Widget } from '../board'
import { NoNavigation } from '../demo'
import { example, on } from '../kit'

function Demo({ values }: { values: Values }) {
  return (
    <NoNavigation className="cs-wide">
      <Board<Widget>
        items={[{ id: 'fila', data: { title: String(values.title ?? 'Na fila'), text: '' }, definition: { defaultColumnSpan: 2, defaultRowSpan: 2 } }]}
        onItemsChange={() => {}}
        i18nStrings={boardStrings}
        empty={null}
        renderItem={(item) => (
          <BoardItem
            header={<Header variant="h2">{item.data.title}</Header>}
            settings={values.settings ? <ButtonDropdown variant="icon" ariaLabel="Opções do painel" items={[{ id: 'remove', text: 'Remover' }]} /> : undefined}
            footer={values.footer ? <Link href="#">Ver a fila</Link> : undefined}
            disableContentPaddings={values.disableContentPaddings as boolean}
            i18nStrings={itemStrings}
          >
            42 mensagens aguardando.
          </BoardItem>
        )}
      />
    </NoNavigation>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Título', 'Na fila', { prop: 'header' }),
    bool('settings', 'Menu de opções', true, { prop: 'settings' }),
    bool('footer', 'Rodapé', false, { prop: 'footer' }),
    bool('disableContentPaddings', 'Conteúdo sem margem'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Um painel de um <b>Board</b>: um resumo que se basta, com o mais importante à vista.
        </>
      }
      sections={[
        {
          title: 'Ações',
          good: { caption: 'Uma só ação no título, num menu de ícone.', node: <Demo values={{ title: 'Na fila', settings: true }} /> },
          bad: { caption: 'Um painel com tarefas complexas; leve a pessoa a outra página.', node: <Demo values={{ title: 'Filtrar, editar e excluir filas', settings: true, footer: true }} /> },
        },
      ]}
      tips={['Não use rodapés que expandem.', 'Ponha filtros complexos numa página própria e deixe um link.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['BoardItem', 'Header', ...(v.settings ? ['ButtonDropdown'] : []), ...(v.footer ? ['Link'] : [])],
      setup: ['// Use dentro do renderItem de um Board.'],
      body: [
        '<BoardItem',
        `  header={<Header variant="h2">{${JSON.stringify(v.title)}}</Header>}`,
        on('settings', v.settings, "  settings={<ButtonDropdown variant=\"icon\" ariaLabel=\"Opções\" items={[{ id: 'remove', text: 'Remover' }]} />}"),
        on('footer', v.footer, '  footer={<Link href="/filas">Ver a fila</Link>}'),
        on('disableContentPaddings', v.disableContentPaddings, '  disableContentPaddings'),
        "  i18nStrings={{ dragHandleAriaLabel: 'Arrastar', resizeHandleAriaLabel: 'Redimensionar' }}",
        '>',
        '  42 mensagens aguardando.',
        '</BoardItem>',
      ],
    }),
  props: propTable<BoardItemProps>()([
    { name: 'header', type: 'ReactNode', default: '—', description: 'Título, um Header.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Conteúdo.' },
    { name: 'settings', type: 'ReactNode', default: '—', description: 'Menu ao lado do título.' },
    { name: 'footer', type: 'ReactNode', default: '—', description: 'Rodapé.' },
    { name: 'disableContentPaddings', type: 'boolean', default: '—', description: 'Conteúdo sem margem.' },
    { name: 'i18nStrings', type: '{ dragHandleAriaLabel; resizeHandleAriaLabel; … }', default: '—', description: 'Rótulos das alças.' },
  ]),
}

export default doc
