import {
  AddSubtractCircleRegular, ArrowRightRegular, ArrowUploadRegular, BookOpenRegular, CalendarLtrRegular, CheckboxCheckedRegular, ChevronDownRegular, ChevronRightRegular, ClockRegular, ColumnTripleRegular, CursorClickRegular, EmojiSparkleRegular, FormRegular, GlobeClockRegular, LineHorizontal1Regular, LinkRegular, MoreHorizontalRegular, NavigationRegular, OptionsRegular, PanelBottomRegular, PanelLeftRegular, PasswordRegular, PaymentRegular, PersonCircleRegular, PhonePageHeaderRegular, PhoneRegular, PresenceAvailableRegular, RadioButtonRegular, StarRegular, StepsRegular, TabDesktopRegular, TagMultipleRegular, TagRegular, TextBulletListRegular, TextBulletListSquareSearchRegular, TextBulletListTreeRegular, TextFontRegular, TextHeader1Regular, TextboxMoreRegular, TextboxRegular, TimerRegular, ToggleRightRegular, WindowHeaderHorizontalRegular,
} from '@fluentui/react-icons'
import type { ComponentEntry, DesignSystem } from '../types'

const basics = 'Básicos'
const forms = 'Formulários'
const navigation = 'Navegação'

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
  categories: [basics, forms, navigation],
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
    entry(forms, 'form-control', 'Form control', FormRegular, 'Rótulo, legenda e mensagens.'),
    entry(forms, 'input', 'Input', TextboxRegular, 'Texto de uma linha.'),
    entry(forms, 'textarea', 'Textarea', TextboxMoreRegular, 'Texto de várias linhas.'),
    entry(forms, 'select', 'Select', ChevronDownRegular, 'Escolhe numa lista.'),
    entry(forms, 'combobox', 'Combobox', TextBulletListSquareSearchRegular, 'Campo com sugestões.'),
    entry(forms, 'checkbox', 'Checkbox', CheckboxCheckedRegular, 'Opções independentes.'),
    entry(forms, 'radio', 'Radio group', RadioButtonRegular, 'Uma entre poucas.'),
    entry(forms, 'switch', 'Switch', ToggleRightRegular, 'Liga e desliga na hora.'),
    entry(forms, 'slider', 'Slider', OptionsRegular, 'Número ou intervalo num trilho.'),
    entry(forms, 'pin-code', 'Pin code', PasswordRegular, 'Código digitado casa a casa.'),
    entry(forms, 'phone-input', 'Phone input', PhoneRegular, 'Telefone com país.'),
    entry(forms, 'payment-card', 'Payment card', PaymentRegular, 'Número de cartão.'),
    entry(forms, 'datepicker', 'Datepicker', CalendarLtrRegular, 'Datas e períodos.'),
    entry(forms, 'timepicker', 'Time picker', ClockRegular, 'Horários.'),
    entry(forms, 'timezonepicker', 'Timezone picker', GlobeClockRegular, 'Fusos horários.'),
    entry(forms, 'file-uploader', 'File uploader', ArrowUploadRegular, 'Envio de arquivos.'),
    entry(forms, 'stepper', 'Stepper', AddSubtractCircleRegular, 'Menos e mais.'),
    entry(forms, 'rating', 'Rating', StarRegular, 'Nota por estrelas ou carinhas.'),
    entry(navigation, 'app-nav-bar', 'App nav bar', NavigationRegular, 'Barra do topo pronta.'),
    entry(navigation, 'header-navigation', 'Header navigation', WindowHeaderHorizontalRegular, 'Cabeçalho peça por peça.'),
    entry(navigation, 'side-navigation', 'Side navigation', PanelLeftRegular, 'Navegação lateral.'),
    entry(navigation, 'bottom-navigation', 'Bottom navigation', PhoneRegular, 'Áreas do app no celular.'),
    entry(navigation, 'mobile-header', 'Mobile header', PhonePageHeaderRegular, 'Topo de tela de celular.'),
    entry(navigation, 'breadcrumbs', 'Breadcrumbs', ChevronRightRegular, 'Onde a página está.'),
    entry(navigation, 'pagination', 'Pagination', BookOpenRegular, 'Divide listas longas.'),
    entry(navigation, 'page-control', 'Page control', MoreHorizontalRegular, 'Posição num carrossel.'),
    entry(navigation, 'tabs-motion', 'Tabs', TabDesktopRegular, 'Partes do mesmo assunto.'),
    entry(navigation, 'segmented-control', 'Segmented control', ColumnTripleRegular, 'Alterna modos.'),
    entry(navigation, 'menu', 'Menu', TextBulletListRegular, 'Lista de ações.'),
    entry(navigation, 'progress-steps', 'Progress steps', StepsRegular, 'Etapas de um processo.'),
    entry(navigation, 'tree-view', 'Tree view', TextBulletListTreeRegular, 'Hierarquia que abre e fecha.'),
  ],
}
