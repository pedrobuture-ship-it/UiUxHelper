import type { DesignSystem } from '../types'

export const spectrum: DesignSystem = {
  id: 'spectrum',
  name: 'Spectrum 2',
  vendor: 'Adobe',
  color: '#d7261c',
  mark: 'Sp',
  group: 'Corporativo',
  docsUrl: 'https://react-spectrum.adobe.com/',
  docs: [
    { kind: 'components', name: 'Componentes React', url: 'https://react-spectrum.adobe.com/Button' },
    { kind: 'foundations', name: 'Guia de design', url: 'https://spectrum.adobe.com/getting-started/introduction' },
    { kind: 'foundations', name: 'Cores', url: 'https://spectrum.adobe.com/foundations/color/colors' },
    { kind: 'start', name: 'Instalação', url: 'https://react-spectrum.adobe.com/getting-started' },
    { kind: 'repo', name: 'Código-fonte', url: 'https://github.com/adobe/react-spectrum' },
  ],
  categories: [],
  components: [],
}
