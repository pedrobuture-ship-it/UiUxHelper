import type { DesignSystem } from '../types'

export const cloudscape: DesignSystem = {
  id: 'cloudscape',
  name: 'Cloudscape',
  vendor: 'Amazon (AWS)',
  color: '#b35400',
  mark: 'Cs',
  group: 'Nuvem e dev',
  docsUrl: 'https://cloudscape.design/',
  docs: [
    { kind: 'components', name: 'Componentes', url: 'https://cloudscape.design/components/' },
    { kind: 'foundations', name: 'Fundamentos', url: 'https://cloudscape.design/foundation/' },
    { kind: 'foundations', name: 'Padrões', url: 'https://cloudscape.design/patterns/' },
    { kind: 'start', name: 'Usar os componentes', url: 'https://cloudscape.design/get-started/for-developers/using-cloudscape-components/' },
    { kind: 'repo', name: 'Código-fonte', url: 'https://github.com/cloudscape-design/components' },
  ],
  categories: [],
  components: [],
}
