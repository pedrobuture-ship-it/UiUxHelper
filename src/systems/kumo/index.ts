import type { DesignSystem } from '../types'

export const kumo: DesignSystem = {
  id: 'kumo',
  name: 'Kumo',
  vendor: 'Cloudflare',
  docsUrl: 'https://kumo-ui.com/',
  docs: [
    { kind: 'components', name: 'Componentes', url: 'https://kumo-ui.com/components/button' },
    { kind: 'foundations', name: 'Cores', url: 'https://kumo-ui.com/colors' },
    { kind: 'start', name: 'Instalação', url: 'https://kumo-ui.com/installation' },
    { kind: 'repo', name: 'Código-fonte', url: 'https://github.com/cloudflare/kumo' },
  ],
  categories: [],
  components: [],
}
