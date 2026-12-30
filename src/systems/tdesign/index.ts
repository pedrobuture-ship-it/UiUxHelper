import type { DesignSystem } from '../types'

export const tdesign: DesignSystem = {
  id: 'tdesign',
  name: 'TDesign',
  vendor: 'Tencent',
  color: '#0052d9',
  mark: 'TD',
  group: 'Corporativo',
  docsUrl: 'https://tdesign.tencent.com/',
  docs: [
    { kind: 'components', name: 'Componentes React', url: 'https://tdesign.tencent.com/react/overview' },
    { kind: 'foundations', name: 'Valores de design', url: 'https://tdesign.tencent.com/design/values' },
    { kind: 'start', name: 'Instalação', url: 'https://tdesign.tencent.com/react/getting-started' },
    { kind: 'repo', name: 'Código-fonte', url: 'https://github.com/Tencent/tdesign-react' },
  ],
  categories: [],
  components: [],
}
