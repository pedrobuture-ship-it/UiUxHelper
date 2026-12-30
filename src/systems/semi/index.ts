import type { DesignSystem } from '../types'

export const semi: DesignSystem = {
  id: 'semi',
  name: 'Semi Design',
  vendor: 'ByteDance',
  color: '#0058d6',
  mark: 'Se',
  group: 'Corporativo',
  docsUrl: 'https://semi.design/en-US',
  docs: [
    { kind: 'components', name: 'Componentes', url: 'https://semi.design/en-US/start/overview' },
    { kind: 'foundations', name: 'Tokens', url: 'https://semi.design/en-US/basic/tokens' },
    { kind: 'start', name: 'Instalação', url: 'https://semi.design/en-US/start/getting-started' },
    { kind: 'repo', name: 'Código-fonte', url: 'https://github.com/DouyinFE/semi-design' },
  ],
  categories: [],
  components: [],
}
