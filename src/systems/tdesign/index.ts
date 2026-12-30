import {
  AlignTopRegular, ArrowCircleUpRegular, ChevronDownRegular, ChevronRightRegular, CursorClickRegular, GridRegular, LinkSquareRegular, MoreHorizontalRegular, NavigationRegular, PanelRightRegular, StepsRegular, TabDesktopRegular, IconsRegular, LineHorizontal1Regular, LinkRegular, PanelLeftRegular, ResizeRegular, SettingsRegular, TextFontSizeRegular,
} from '@fluentui/react-icons'
import type { ComponentEntry, DesignSystem } from '../types'

const basics = 'Básicos'
const layout = 'Leiaute'
const navigation = 'Navegação'

type Load = ComponentEntry['load']
const modules = import.meta.glob<Awaited<ReturnType<Load>>>(['./components/*.tsx', './pages/*.tsx'])

const load = (folder: 'components' | 'pages') => (category: string, id: string, name: string, icon: ComponentEntry['icon'], description: string): ComponentEntry => ({
  category,
  id,
  name,
  icon,
  description,
  load: modules[`./${folder}/${id}.tsx`],
})
const entry = load('components')

export const tdesign: DesignSystem = {
  id: 'tdesign',
  name: 'TDesign',
  vendor: 'Tencent',
  color: '#0052d9',
  mark: 'TD',
  group: 'Corporativo',
  docsUrl: 'https://tdesign.tencent.com/',
  docs: [
    { kind: 'components', name: 'Componentes React', url: 'https://tdesign.tencent.com/react/overview' },
    { kind: 'foundations', name: 'Valores de design', url: 'https://tdesign.tencent.com/design/values' },
    { kind: 'start', name: 'Instalação', url: 'https://tdesign.tencent.com/react/getting-started' },
    { kind: 'repo', name: 'Código-fonte', url: 'https://github.com/Tencent/tdesign-react' },
  ],
  categories: [basics, layout, navigation],
  loadFrame: () => import('./Frame'),
  components: [
    entry(basics, 'button', 'Button', CursorClickRegular, 'Dispara uma ação.'),
    entry(basics, 'icon', 'Icon', IconsRegular, 'Os ícones do pacote próprio.'),
    entry(basics, 'link', 'Link', LinkRegular, 'Leva a outra página.'),
    entry(basics, 'typography', 'Typography', TextFontSizeRegular, 'Títulos, parágrafos e texto.'),
    entry(basics, 'config-provider', 'ConfigProvider', SettingsRegular, 'Configuração de todos os componentes.'),
    entry(layout, 'divider', 'Divider', LineHorizontal1Regular, 'Linha que separa conteúdos.'),
    entry(layout, 'grid', 'Grid', GridRegular, 'Grade de 12 colunas.'),
    entry(layout, 'layout', 'Layout', PanelLeftRegular, 'Topo, lateral, conteúdo e rodapé.'),
    entry(layout, 'space', 'Space', ResizeRegular, 'Intervalo igual entre elementos.'),
    entry(navigation, 'affix', 'Affix', AlignTopRegular, 'Prende um elemento durante a rolagem.'),
    entry(navigation, 'anchor', 'Anchor', LinkSquareRegular, 'Saltos dentro de uma página longa.'),
    entry(navigation, 'back-top', 'BackTop', ArrowCircleUpRegular, 'Volta ao começo.'),
    entry(navigation, 'breadcrumb', 'Breadcrumb', ChevronRightRegular, 'Caminho até a página atual.'),
    entry(navigation, 'dropdown', 'Dropdown', ChevronDownRegular, 'Menu de ações atrás de um botão.'),
    entry(navigation, 'menu', 'Menu', NavigationRegular, 'Navegação lateral ou de topo.'),
    entry(navigation, 'pagination', 'Pagination', MoreHorizontalRegular, 'Divide muitos resultados.'),
    entry(navigation, 'steps', 'Steps', StepsRegular, 'Etapas de um processo.'),
    entry(navigation, 'sticky-tool', 'StickyTool', PanelRightRegular, 'Atalhos presos à lateral.'),
    entry(navigation, 'tabs', 'Tabs', TabDesktopRegular, 'Alterna conteúdos do mesmo nível.'),
  ],
}
