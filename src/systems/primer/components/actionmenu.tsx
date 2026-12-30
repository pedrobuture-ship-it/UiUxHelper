import { ActionList, ActionMenu } from '@primer/react'
import { CopyIcon, PencilIcon, TrashIcon } from '@primer/octicons-react'
import type { ComponentProps } from 'react'
import { jsx, line, propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, icons } from '../kit'

type OverlayProps = ComponentProps<typeof ActionMenu.Overlay>

const doc: ComponentDoc = {
  controls: [
    choice('align', 'Alinhamento', 'start', [['start', 'Início'], ['center', 'Centro'], ['end', 'Fim']]),
    choice('side', 'Lado', 'outside-bottom', [['outside-bottom', 'Abaixo'], ['outside-top', 'Acima'], ['outside-right', 'Direita'], ['outside-left', 'Esquerda']]),
    bool('icons', 'Ícones', true, { prop: false }),
    bool('selection', 'Escolha única', false, { prop: 'selectionVariant', hint: 'O item escolhido ganha uma marca.' }),
  ],
  Preview: ({ values }) => (
    <ActionMenu key={String(values.selection)}>
      <ActionMenu.Button>Ações</ActionMenu.Button>
      <ActionMenu.Overlay align={values.align as OverlayProps['align']} side={values.side as OverlayProps['side']} width="small">
        {values.selection ? (
          <ActionList selectionVariant="single">
            {['Mais recentes', 'Mais antigos', 'Mais comentados'].map((label, i) => (
              <ActionList.Item key={label} selected={i === 0}>{label}</ActionList.Item>
            ))}
          </ActionList>
        ) : (
          <ActionList>
            <ActionList.Item>
              {values.icons ? <ActionList.LeadingVisual><PencilIcon /></ActionList.LeadingVisual> : null}
              Editar
            </ActionList.Item>
            <ActionList.Item>
              {values.icons ? <ActionList.LeadingVisual><CopyIcon /></ActionList.LeadingVisual> : null}
              Duplicar
            </ActionList.Item>
            <ActionList.Divider />
            <ActionList.Item variant="danger">
              {values.icons ? <ActionList.LeadingVisual><TrashIcon /></ActionList.LeadingVisual> : null}
              Excluir
            </ActionList.Item>
          </ActionList>
        )}
      </ActionMenu.Overlay>
    </ActionMenu>
  ),
  Usage: () => <Usage intro="Um botão que abre uma lista de ações ou opções. Monta-se com ActionMenu e ActionList." tips={['A ação mais usada deve ficar visível, fora do menu.', 'Separe e marque como danger o que apaga.', 'Para muitas opções ou busca, use SelectPanel.']} />,
  code: (v) =>
    example({
      imports: ['ActionList', 'ActionMenu'],
      extraImports: [icons('icons', v.icons && !v.selection, 'TrashIcon')],
      body: jsx('ActionMenu', [], [
        line('<ActionMenu.Button>Ações</ActionMenu.Button>'),
        line(`<ActionMenu.Overlay${v.align !== 'start' ? ` align="${v.align}"` : ''}${v.side !== 'outside-bottom' ? ` side="${v.side}"` : ''}>`, v.align !== 'start' ? 'align' : 'side'),
        ...(v.selection
          ? [line('  <ActionList selectionVariant="single">', 'selection'), line('    <ActionList.Item selected>Mais recentes</ActionList.Item>')]
          : [line('  <ActionList>'), line('    <ActionList.Item>Editar</ActionList.Item>'), line('    <ActionList.Item variant="danger">'), ...(v.icons ? [line('      <ActionList.LeadingVisual><TrashIcon /></ActionList.LeadingVisual>', 'icons')] : []), line('      Excluir'), line('    </ActionList.Item>')]),
        line('  </ActionList>'),
        line('</ActionMenu.Overlay>'),
      ]),
    }),
  props: propTable<ComponentProps<typeof ActionMenu> & OverlayProps>()([
    { name: 'open', type: 'boolean', default: '—', description: 'Controla a abertura (em ActionMenu).' },
    { name: 'onOpenChange', type: '(aberto: boolean) => void', default: '—', description: 'Ao abrir e fechar (em ActionMenu).' },
    { name: 'align', type: "'start' | 'center' | 'end'", default: "'start'", description: 'Alinhamento (em Overlay).' },
    { name: 'side', type: "'outside-bottom' | 'outside-top' | …", default: "'outside-bottom'", description: 'De que lado abre (em Overlay).' },
    { name: 'width', type: "'small' | 'medium' | 'large' | 'auto' | …", default: "'auto'", description: 'Largura (em Overlay).' },
  ]),
}
export default doc
