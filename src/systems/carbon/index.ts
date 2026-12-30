import type { DesignSystem } from '../types'

export const carbon: DesignSystem = {
  id: 'carbon',
  name: 'Carbon',
  vendor: 'IBM',
  docsUrl: 'https://www.carbondesignsystem.com/',
  docs: [
    { kind: 'components', name: 'Componentes', url: 'https://www.carbondesignsystem.com/building-blocks/core/components/overview/components' },
    { kind: 'components', name: 'Storybook React', url: 'https://react.carbondesignsystem.com/' },
    { kind: 'foundations', name: 'Cores', url: 'https://www.carbondesignsystem.com/building-blocks/foundations/color/overview' },
    { kind: 'foundations', name: 'Acessibilidade', url: 'https://www.carbondesignsystem.com/building-blocks/foundations/accessibility/overview' },
    { kind: 'start', name: 'Começar a desenvolver', url: 'https://www.carbondesignsystem.com/getting-started/developing/overview' },
    { kind: 'repo', name: 'Código-fonte', url: 'https://github.com/carbon-design-system/carbon' },
  ],
  categories: [],
  components: [],
}
