import type { DesignSystem } from '../types'

export const govbr: DesignSystem = {
  id: 'govbr',
  name: 'GOV.BR',
  vendor: 'Governo do Brasil',
  color: '#1351b4',
  mark: 'BR',
  group: 'Governo',
  docsUrl: 'https://www.gov.br/ds/home',
  docs: [
    { kind: 'components', name: 'Componentes', url: 'https://www.gov.br/ds/components/visao-geral' },
    { kind: 'components', name: 'Storybook React', url: 'https://govbr-ds.gitlab.io/bibliotecas/react-components/' },
    { kind: 'foundations', name: 'Fundamentos visuais', url: 'https://www.gov.br/ds/fundamentos-visuais/visao-geral' },
    { kind: 'foundations', name: 'Princípios', url: 'https://www.gov.br/ds/introducao/principios' },
    { kind: 'foundations', name: 'Acessibilidade', url: 'https://www.gov.br/ds/acessibilidade' },
    { kind: 'start', name: 'Como começar', url: 'https://www.gov.br/ds/como-comecar/introducao' },
    { kind: 'repo', name: 'Código-fonte', url: 'https://gitlab.com/govbr-ds/bibliotecas/react-components' },
  ],
  categories: [],
  components: [],
}
