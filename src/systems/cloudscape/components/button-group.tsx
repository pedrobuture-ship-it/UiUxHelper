import { useState } from 'react'
import ButtonGroup, { type ButtonGroupProps } from '@cloudscape-design/components/button-group'
import StatusIndicator from '@cloudscape-design/components/status-indicator'
import { jsx, line, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [liked, setLiked] = useState(false)
  const items: ButtonGroupProps.ItemOrGroup[] = [
    ...(values.feedback
      ? [{ type: 'icon-toggle-button' as const, id: 'like', text: 'Gostei', iconName: 'thumbs-up' as const, pressedIconName: 'thumbs-up-filled' as const, pressed: liked }]
      : []),
    ...(values.copy
      ? [{ type: 'icon-button' as const, id: 'copy', text: 'Copiar', iconName: 'copy' as const, popoverFeedback: <StatusIndicator type="success">Copiado</StatusIndicator> }]
      : []),
    { type: 'icon-button', id: 'redo', text: 'Gerar de novo', iconName: 'refresh', disabled: values.disabled as boolean, loading: values.loading as boolean },
    ...(values.file ? [{ type: 'icon-file-input' as const, id: 'file', text: 'Anexar arquivo' }] : []),
    ...(values.menu
      ? [{ type: 'menu-dropdown' as const, id: 'more', text: 'Mais ações', items: [{ id: 'report', text: 'Relatar problema' }, { id: 'share', text: 'Compartilhar' }] }]
      : []),
  ]
  return (
    <ButtonGroup
      variant="icon"
      ariaLabel="Ações da resposta"
      items={items}
      dropdownExpandToViewport
      onItemClick={({ detail }) => detail.id === 'like' && setLiked(!!detail.pressed)}
    />
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('copy', 'Copiar, com confirmação', true, { prop: 'items' }),
    bool('feedback', 'Botão de alternar', true, { prop: 'items' }),
    bool('file', 'Escolher arquivo', false, { prop: 'items' }),
    bool('menu', 'Menu "Mais ações"', true, { prop: 'items' }),
    bool('loading', 'Gerar de novo carregando', false, { prop: 'items' }),
    bool('disabled', 'Gerar de novo desativado', false, { prop: 'items' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Ações <b>frequentes</b> em forma de ícone, lado a lado, como as de uma resposta de IA. As menos usadas vão para o
          menu.
        </>
      }
      sections={[
        {
          title: 'O que fica à vista',
          good: { caption: 'Copiar fica visível porque mostra uma confirmação.', node: <Demo values={{ copy: true, menu: true }} /> },
          bad: { caption: 'Tudo escondido no menu custa um clique a mais.', node: <Demo values={{ menu: true }} /> },
        },
      ]}
      tips={['O popover do botão serve só para sucesso ou erro.', 'Cada item precisa de um text: é o nome lido e a dica.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['ButtonGroup', ...(v.copy ? ['StatusIndicator'] : [])],
      extraImports: v.feedback ? [useStateImport] : [],
      setup: v.feedback ? [line('const [liked, setLiked] = useState(false)', 'feedback'), line('')] : [],
      body: jsx('ButtonGroup', [
        { text: 'variant="icon"' },
        { text: 'ariaLabel="Ações da resposta"' },
        { text: 'items={[' },
        on('feedback', v.feedback, "  { type: 'icon-toggle-button', id: 'like', text: 'Gostei', iconName: 'thumbs-up', pressedIconName: 'thumbs-up-filled', pressed: liked },"),
        on('copy', v.copy, "  { type: 'icon-button', id: 'copy', text: 'Copiar', iconName: 'copy', popoverFeedback: <StatusIndicator type=\"success\">Copiado</StatusIndicator> },"),
        { key: v.loading ? 'loading' : 'disabled', text: `  { type: 'icon-button', id: 'redo', text: 'Gerar de novo', iconName: 'refresh'${v.disabled ? ', disabled: true' : ''}${v.loading ? ', loading: true' : ''} },` },
        on('file', v.file, "  { type: 'icon-file-input', id: 'file', text: 'Anexar arquivo' },"),
        on('menu', v.menu, "  { type: 'menu-dropdown', id: 'more', text: 'Mais ações', items: [{ id: 'report', text: 'Relatar problema' }] },"),
        { text: ']}' },
        on('feedback', v.feedback, "onItemClick={({ detail }) => detail.id === 'like' && setLiked(!!detail.pressed)}"),
      ]),
    }),
  props: propTable<ButtonGroupProps>()([
    { name: 'variant', type: "'icon'", default: '—', description: 'Única variante, obrigatória.' },
    { name: 'items', type: 'ReadonlyArray<Item | Group>', default: '—', description: 'Botões, alternâncias, arquivo, menu e grupos.' },
    { name: 'ariaLabel', type: 'string', default: '—', description: 'Nome do grupo para o leitor de tela.' },
    { name: 'onItemClick', type: '({ detail: { id, pressed } }) => void', default: '—', description: 'Item acionado.' },
    { name: 'onFilesChange', type: '({ detail: { id, files } }) => void', default: '—', description: 'Arquivos escolhidos.' },
    { name: 'dropdownExpandToViewport', type: 'boolean', default: 'false', description: 'O menu pode passar do contêiner.' },
  ]),
}

export default doc
