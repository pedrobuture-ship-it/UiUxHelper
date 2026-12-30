import type { DesignSystem } from '../types'

export const primer: DesignSystem = {
  id: 'primer',
  name: 'Primer',
  vendor: 'GitHub',
  docsUrl: 'https://primer.style/product/',
  docs: [
    { kind: 'components', name: 'Componentes', url: 'https://primer.style/product/components/' },
    { kind: 'foundations', name: 'Fundamentos', url: 'https://primer.style/product/getting-started/foundations/' },
    { kind: 'foundations', name: 'Primitivos (tokens)', url: 'https://primer.style/product/primitives/' },
    { kind: 'start', name: 'Começar com React', url: 'https://primer.style/product/getting-started/react/' },
    { kind: 'repo', name: 'Código-fonte', url: 'https://github.com/primer/react' },
  ],
  categories: [],
  components: [],
}
