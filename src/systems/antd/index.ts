import type { DesignSystem } from '../types'

export const antd: DesignSystem = {
  id: 'antd',
  name: 'Ant Design',
  vendor: 'Ant Group',
  color: '#1668dc',
  mark: 'An',
  group: 'Corporativo',
  docsUrl: 'https://ant.design/',
  docs: [
    { kind: 'components', name: 'Componentes', url: 'https://ant.design/components/overview/' },
    { kind: 'foundations', name: 'Guia de design', url: 'https://ant.design/docs/spec/introduce/' },
    { kind: 'start', name: 'Começar com React', url: 'https://ant.design/docs/react/introduce/' },
    { kind: 'repo', name: 'Código-fonte', url: 'https://github.com/ant-design/ant-design' },
  ],
  categories: [],
  components: [],
}
