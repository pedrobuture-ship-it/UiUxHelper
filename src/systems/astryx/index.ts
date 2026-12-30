import {
  CursorClickRegular, CircleSmallRegular, MoreCircleRegular, ToggleLeftRegular, LinkRegular, TabDesktopRegular,
  ChevronDownRegular, MoreHorizontalRegular, CursorHoverRegular, ToolboxRegular,
} from '@fluentui/react-icons'
import type { ComponentEntry, DesignSystem } from '../types'

const actions = 'Ações'
const forms = 'Formulários'
const navigation = 'Navegação'
const content = 'Conteúdo'
const layout = 'Leiaute e contêineres'
const data = 'Tabelas e listas'
const status = 'Avisos e status'
const overlays = 'Sobreposição'
const chat = 'Conversa (Chat)'
const utilities = 'Utilitários'
const base = 'Fundamentos · Base'
const visual = 'Fundamentos · Visual'
const experience = 'Fundamentos · Conteúdo e experiência'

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

export const astryx: DesignSystem = {
  id: 'astryx',
  name: 'Astryx',
  vendor: 'Meta',
  color: '#0064e0',
  mark: 'Ax',
  group: 'Consumo',
  docsUrl: 'https://astryx.atmeta.com/',
  docs: [
    { kind: 'components', name: 'Componentes', url: 'https://astryx.atmeta.com/components' },
    { kind: 'components', name: 'Storybook', url: 'https://astryx.atmeta.com/storybook/' },
    { kind: 'foundations', name: 'Tokens', url: 'https://astryx.atmeta.com/docs/tokens' },
    { kind: 'foundations', name: 'Temas', url: 'https://astryx.atmeta.com/themes' },
    { kind: 'start', name: 'Instalação', url: 'https://astryx.atmeta.com/docs/getting-started' },
    { kind: 'repo', name: 'Código-fonte', url: 'https://github.com/meta/astryx' },
  ],
  categories: [base, visual, experience, actions, forms, navigation, content, layout, data, status, overlays, chat, utilities],
  loadFrame: () => import('./Frame'),
  components: [
    entry(actions, 'button', 'Button', CursorClickRegular, 'Ações, em quatro níveis de ênfase.'),
    entry(actions, 'iconbutton', 'Icon button', CircleSmallRegular, 'Botão só com ícone.'),
    entry(actions, 'buttongroup', 'Button group', MoreCircleRegular, 'Ações parentes numa peça.'),
    entry(actions, 'togglebutton', 'Toggle button', ToggleLeftRegular, 'Botão que fica ligado.'),
    entry(actions, 'link', 'Link', LinkRegular, 'Leva a outro lugar.'),
    entry(actions, 'segmentedcontrol', 'Segmented control', TabDesktopRegular, 'Um valor entre poucos.'),
    entry(actions, 'dropdownmenu', 'Dropdown menu', ChevronDownRegular, 'Ações atrás de um botão.'),
    entry(actions, 'moremenu', 'More menu', MoreHorizontalRegular, 'Os três pontos.'),
    entry(actions, 'contextmenu', 'Context menu', CursorHoverRegular, 'Menu do botão direito.'),
    entry(actions, 'toolbar', 'Toolbar', ToolboxRegular, 'Barra de ações do conteúdo.'),
  ],
}
