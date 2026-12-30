import type { DesignSystem } from '../types'

export const nvidia: DesignSystem = {
  id: 'nvidia',
  name: 'KUI Foundations',
  vendor: 'NVIDIA',
  color: '#4d7a00',
  mark: 'KU',
  group: 'Nuvem e dev',
  docsUrl: 'https://design.nvidia.com/design-system/docs/',
  docs: [
    { kind: 'components', name: 'Componentes', url: 'https://design.nvidia.com/design-system/docs/components/' },
    { kind: 'foundations', name: 'Cores', url: 'https://design.nvidia.com/design-system/docs/fundamentals/color/' },
    { kind: 'foundations', name: 'Tipografia', url: 'https://design.nvidia.com/design-system/docs/fundamentals/typography/' },
    { kind: 'start', name: 'Instalação', url: 'https://design.nvidia.com/design-system/docs/get-started/installation/' },
  ],
  categories: [],
  components: [],
}
