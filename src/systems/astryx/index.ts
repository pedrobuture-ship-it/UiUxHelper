import type { DesignSystem } from '../types'

export const astryx: DesignSystem = {
  id: 'astryx',
  name: 'Astryx',
  vendor: 'Meta',
  color: '#0064e0',
  mark: 'Ax',
  group: 'Consumo',
  docsUrl: 'https://astryx.atmeta.com/',
  docs: [
    { kind: 'components', name: 'Componentes', url: 'https://astryx.atmeta.com/components' },
    { kind: 'components', name: 'Storybook', url: 'https://astryx.atmeta.com/storybook/' },
    { kind: 'foundations', name: 'Tokens', url: 'https://astryx.atmeta.com/docs/tokens' },
    { kind: 'foundations', name: 'Temas', url: 'https://astryx.atmeta.com/themes' },
    { kind: 'start', name: 'Instalação', url: 'https://astryx.atmeta.com/docs/getting-started' },
    { kind: 'repo', name: 'Código-fonte', url: 'https://github.com/meta/astryx' },
  ],
  categories: [],
  components: [],
}
