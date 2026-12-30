import type { DesignSystem } from '../types'

export const baseweb: DesignSystem = {
  id: 'baseweb',
  name: 'Base Web',
  vendor: 'Uber',
  color: '#000000',
  mark: 'BW',
  group: 'Consumo',
  docsUrl: 'https://baseweb.design/',
  docs: [
    { kind: 'components', name: 'Componentes', url: 'https://baseweb.design/components/' },
    { kind: 'foundations', name: 'Cores', url: 'https://baseweb.design/guides/colors/' },
    { kind: 'foundations', name: 'Temas', url: 'https://baseweb.design/guides/theming/' },
    { kind: 'foundations', name: 'Base (guia de design)', url: 'https://base.uber.com/6d2425e9f/p/294ab4-base-design-system' },
    { kind: 'start', name: 'Instalação', url: 'https://baseweb.design/getting-started/setup/' },
    { kind: 'repo', name: 'Código-fonte', url: 'https://github.com/uber/baseweb' },
  ],
  categories: [],
  components: [],
}
