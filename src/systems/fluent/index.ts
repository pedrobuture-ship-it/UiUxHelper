import type { DesignSystem } from '../types'

export const fluent: DesignSystem = {
  id: 'fluent',
  name: 'Fluent 2',
  vendor: 'Microsoft',
  docsUrl: 'https://fluent2.microsoft.design/components/web/react',
  loadFrame: () => import('./Frame'),
  components: [
    {
      id: 'button',
      name: 'Button',
      description: 'Dispara uma ação ou um evento.',
      load: () => import('./components/button'),
    },
  ],
}
