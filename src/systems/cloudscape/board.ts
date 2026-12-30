import type { BoardProps } from '@cloudscape-design/board-components/board'
import type { BoardItemProps } from '@cloudscape-design/board-components/board-item'

/** Textos em português das peças do quadro, que não vêm do I18nProvider. */
export interface Widget {
  title: string
  text: string
}

export const boardStrings: BoardProps.I18nStrings<Widget> = {
  liveAnnouncementDndStarted: (operation) => (operation === 'resize' ? 'Redimensionando.' : 'Movendo.'),
  liveAnnouncementDndItemReordered: ({ item }) => `${item.data.title} movido.`,
  liveAnnouncementDndItemResized: ({ item }) => `${item.data.title} redimensionado.`,
  liveAnnouncementDndItemInserted: ({ item }) => `${item.data.title} inserido.`,
  liveAnnouncementDndCommitted: () => 'Mudança confirmada.',
  liveAnnouncementDndDiscarded: () => 'Mudança descartada.',
  liveAnnouncementItemRemoved: ({ item }) => `${item.data.title} removido.`,
  navigationAriaLabel: 'Quadro',
  navigationItemAriaLabel: (item) => item?.data.title ?? 'Vazio',
}

export const itemStrings: BoardItemProps.I18nStrings = {
  dragHandleAriaLabel: 'Alça de arraste',
  dragHandleAriaDescription: 'Use Espaço ou Enter para mover e as setas para posicionar. Esc cancela.',
  resizeHandleAriaLabel: 'Alça de redimensionamento',
  resizeHandleAriaDescription: 'Use Espaço ou Enter para redimensionar com as setas. Esc cancela.',
}
