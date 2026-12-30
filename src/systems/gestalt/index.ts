import type { DesignSystem } from '../types'

export const gestalt: DesignSystem = {
  id: 'gestalt',
  name: 'Gestalt',
  vendor: 'Pinterest',
  color: '#cc0020',
  mark: 'Gs',
  group: 'Consumo',
  docsUrl: 'https://gestalt.pinterest.systems/',
  docs: [
    { kind: 'components', name: 'Componentes web', url: 'https://gestalt.pinterest.systems/v1/web/overview/' },
    { kind: 'foundations', name: 'Fundamentos', url: 'https://gestalt.pinterest.systems/v1/foundations/overview/' },
    { kind: 'start', name: 'Instalação', url: 'https://gestalt.pinterest.systems/v1/get_started/developers/installation/' },
    { kind: 'repo', name: 'Código-fonte', url: 'https://github.com/pinterest/gestalt' },
  ],
  categories: [],
  components: [],
}
