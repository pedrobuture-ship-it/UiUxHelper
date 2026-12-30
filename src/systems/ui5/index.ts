import type { DesignSystem } from '../types'

export const ui5: DesignSystem = {
  id: 'ui5',
  name: 'UI5 (Fiori)',
  vendor: 'SAP',
  color: '#0854a0',
  mark: 'U5',
  group: 'Corporativo',
  docsUrl: 'https://www.sap.com/design-system/fiori-design-web/',
  docs: [
    { kind: 'components', name: 'Guia dos componentes', url: 'https://www.sap.com/design-system/fiori-design-web/v1-154/ui-elements' },
    { kind: 'foundations', name: 'Cores', url: 'https://www.sap.com/design-system/fiori-design-web/v1-154/foundations/visual/colors-overview' },
    { kind: 'foundations', name: 'Tokens', url: 'https://www.sap.com/design-system/fiori-design-web/v1-154/foundations/visual/design-tokens' },
    { kind: 'start', name: 'Componentes React', url: 'https://ui5.github.io/webcomponents-react/v2/' },
    { kind: 'repo', name: 'Código-fonte', url: 'https://github.com/UI5/webcomponents-react' },
  ],
  categories: [],
  components: [],
}
