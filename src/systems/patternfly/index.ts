import type { DesignSystem } from '../types'

export const patternfly: DesignSystem = {
  id: 'patternfly',
  name: 'PatternFly',
  vendor: 'Red Hat',
  color: '#b00000',
  mark: 'PF',
  group: 'Nuvem e dev',
  docsUrl: 'https://www.patternfly.org/',
  docs: [
    { kind: 'components', name: 'Componentes', url: 'https://www.patternfly.org/components/overview' },
    { kind: 'foundations', name: 'Fundamentos e estilos', url: 'https://www.patternfly.org/foundations-and-styles/overview' },
    { kind: 'foundations', name: 'Cores', url: 'https://www.patternfly.org/foundations-and-styles/colors' },
    { kind: 'start', name: 'Começar a desenvolver', url: 'https://www.patternfly.org/get-started/develop' },
    { kind: 'repo', name: 'Código-fonte', url: 'https://github.com/patternfly/patternfly-react' },
  ],
  categories: [],
  components: [],
}
