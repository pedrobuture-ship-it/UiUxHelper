import { select } from '../controls'

/** As 12 posições que Tooltip, Popover e Popconfirm aceitam. */
export const placements = {
  top: 'Acima',
  topLeft: 'Acima, no início',
  topRight: 'Acima, no fim',
  bottom: 'Abaixo',
  bottomLeft: 'Abaixo, no início',
  bottomRight: 'Abaixo, no fim',
  left: 'À esquerda',
  leftTop: 'À esquerda, no topo',
  leftBottom: 'À esquerda, na base',
  right: 'À direita',
  rightTop: 'À direita, no topo',
  rightBottom: 'À direita, na base',
}

export const placementControl = () => select('placement', 'Posição', 'top', Object.entries(placements) as [string, string][])
