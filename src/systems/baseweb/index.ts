import {
  ArrowRightRegular, CursorClickRegular, EmojiSparkleRegular, LineHorizontal1Regular, LinkRegular, MoreHorizontalRegular, PanelBottomRegular, PersonCircleRegular, PresenceAvailableRegular, TagMultipleRegular, TagRegular, TextFontRegular, TextHeader1Regular, TimerRegular,
} from '@fluentui/react-icons'
import type { ComponentEntry, DesignSystem } from '../types'

const basics = 'Básicos'

type Load = ComponentEntry['load']
const modules = import.meta.glob<Awaited<ReturnType<Load>>>('./components/*.tsx')

const entry = (category: string, id: string, name: string, icon: ComponentEntry['icon'], description: string): ComponentEntry => ({
  category,
  id,
  name,
  icon,
  description,
  load: modules[`./components/${id}.tsx`],
})

export const baseweb: DesignSystem = {
  id: 'baseweb',
  name: 'Base Web',
  vendor: 'Uber',
  color: '#000000',
  mark: 'BW',
  group: 'Consumo',
  docsUrl: 'https://baseweb.design/',
  docs: [
    { kind: 'components', name: 'Componentes', url: 'https://baseweb.design/components/' },
    { kind: 'foundations', name: 'Cores', url: 'https://baseweb.design/guides/colors/' },
    { kind: 'foundations', name: 'Temas', url: 'https://baseweb.design/guides/theming/' },
    { kind: 'foundations', name: 'Base (guia de design)', url: 'https://base.uber.com/6d2425e9f/p/294ab4-base-design-system' },
    { kind: 'start', name: 'Instalação', url: 'https://baseweb.design/getting-started/setup/' },
    { kind: 'repo', name: 'Código-fonte', url: 'https://github.com/uber/baseweb' },
  ],
  categories: [basics],
  loadFrame: () => import('./Frame'),
  components: [
    entry(basics, 'button', 'Button', CursorClickRegular, 'Dispara uma ação.'),
    entry(basics, 'button-group', 'Button group', MoreHorizontalRegular, 'Ações ou opções lado a lado.'),
    entry(basics, 'button-dock', 'Button dock', PanelBottomRegular, 'Ações finais da tela.'),
    entry(basics, 'button-timed', 'Button timed', TimerRegular, 'Age sozinho ao fim do tempo.'),
    entry(basics, 'sliding-button', 'Sliding button', ArrowRightRegular, 'Deslize para confirmar.'),
    entry(basics, 'tag', 'Tag', TagRegular, 'Classifica em uma palavra.'),
    entry(basics, 'tag-group', 'Tag group', TagMultipleRegular, 'Conjunto de tags.'),
    entry(basics, 'badge', 'Badge', PresenceAvailableRegular, 'Estado ou contagem num item.'),
    entry(basics, 'avatar', 'Avatar', PersonCircleRegular, 'Pessoa ou conta.'),
    entry(basics, 'icon', 'Icon', EmojiSparkleRegular, 'Os ícones da biblioteca.'),
    entry(basics, 'link', 'Link', LinkRegular, 'Leva a outro lugar.'),
    entry(basics, 'typography', 'Typography', TextFontRegular, 'Os estilos de texto.'),
    entry(basics, 'heading', 'Heading', TextHeader1Regular, 'Títulos com o nível certo.'),
    entry(basics, 'divider', 'Divider', LineHorizontal1Regular, 'Separa grupos.'),
  ],
}
