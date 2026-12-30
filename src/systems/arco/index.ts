import type { DesignSystem } from '../types'

export const arco: DesignSystem = {
  id: 'arco',
  name: 'Arco Design',
  vendor: 'ByteDance',
  color: '#165dff',
  mark: 'Ar',
  group: 'Corporativo',
  docsUrl: 'https://arco.design/',
  docs: [
    { kind: 'components', name: 'Componentes React', url: 'https://arco.design/react/en-US/docs/overview' },
    { kind: 'foundations', name: 'Guia de design', url: 'https://arco.design/docs/en-US/spec/introduce' },
    { kind: 'foundations', name: 'Tokens', url: 'https://arco.design/react/en-US/docs/token' },
    { kind: 'start', name: 'Instalação', url: 'https://arco.design/react/en-US/docs/start' },
    { kind: 'repo', name: 'Código-fonte', url: 'https://github.com/arco-design/arco-design' },
  ],
  categories: [],
  components: [],
}
