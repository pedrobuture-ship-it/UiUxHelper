import {
  CursorClickRegular, CircleSmallRegular, MoreCircleRegular, ToggleLeftRegular, LinkRegular, TabDesktopRegular,
  ChevronDownRegular, MoreHorizontalRegular, CursorHoverRegular, ToolboxRegular, TextboxRegular,
  TextboxAlignTopRegular, NumberSymbolRegular, CheckboxCheckedRegular, SelectAllOnRegular, RadioButtonRegular,
  ToggleRightRegular, OptionsRegular, CalendarLtrRegular, CalendarMultipleRegular, CalendarClockRegular,
  ClockRegular, CalendarMonthRegular, AttachRegular, FilterRegular, AppsListRegular, ArrowSwapRegular,
  TextBulletListAddRegular, TextFieldRegular, ErrorCircleRegular, GroupRegular, FormRegular, CircleRegular,
  ChevronDoubleRightRegular, PanelLeftExpandRegular, TextBulletListRegular, DocumentBulletListRegular,
  PanelLeftRegular, StepsRegular, PanelTopContractRegular, TextboxSettingsRegular, MultiselectLtrRegular,
  SearchRegular, TagMultipleRegular, PersonRegular, PeopleRegular, TextQuoteRegular, BookInformationRegular,
  CodeRegular, CodeBlockRegular, BranchCompareRegular, MailInboxRegular, IconsRegular, KeyboardRegular,
  MarkdownRegular, TextTRegular, TextHeader1Regular, ImageRegular, TimerRegular, CalendarDateRegular, TagRegular,
  WindowRegular, RatioOneToOneRegular, CardUiRegular, SlideMultipleRegular, AlignCenterHorizontalRegular,
  ChevronDownUpRegular, LineHorizontal1Regular, GridRegular, LayoutColumnTwoRegular, ResizeRegular,
  ArrowSortRegular, LayoutRowTwoRegular, AppsRegular, StackRegular,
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
    entry(forms, 'textinput', 'Text input', TextboxRegular, 'Uma linha de texto.'),
    entry(forms, 'textarea', 'Text area', TextboxAlignTopRegular, 'Texto longo.'),
    entry(forms, 'numberinput', 'Number input', NumberSymbolRegular, 'Quantidades e medidas.'),
    entry(forms, 'checkboxinput', 'Checkbox input', CheckboxCheckedRegular, 'Liga uma opção.'),
    entry(forms, 'checkboxlist', 'Checkbox list', SelectAllOnRegular, 'Várias caixas juntas.'),
    entry(forms, 'radiolist', 'Radio list', RadioButtonRegular, 'Uma entre poucas.'),
    entry(forms, 'switch', 'Switch', ToggleRightRegular, 'Liga e desliga na hora.'),
    entry(forms, 'slider', 'Slider', OptionsRegular, 'Valor num intervalo.'),
    entry(forms, 'selector', 'Selector', TextboxSettingsRegular, 'Lista suspensa.'),
    entry(forms, 'multiselector', 'Multi selector', MultiselectLtrRegular, 'Várias opções na lista.'),
    entry(forms, 'typeahead', 'Typeahead', SearchRegular, 'Busca enquanto digita.'),
    entry(forms, 'tokenizer', 'Tokenizer', TagMultipleRegular, 'Vários itens em etiquetas.'),
    entry(forms, 'dateinput', 'Date input', CalendarLtrRegular, 'Data digitada ou no calendário.'),
    entry(forms, 'daterangeinput', 'Date range input', CalendarMultipleRegular, 'Começo e fim.'),
    entry(forms, 'datetimeinput', 'Date time input', CalendarClockRegular, 'Data e hora.'),
    entry(forms, 'timeinput', 'Time input', ClockRegular, 'Hora do dia.'),
    entry(forms, 'calendar', 'Calendar', CalendarMonthRegular, 'O mês sempre aberto.'),
    entry(forms, 'fileinput', 'File input', AttachRegular, 'Escolha de arquivos.'),
    entry(forms, 'powersearch', 'Power search', FilterRegular, 'Filtros estruturados.'),
    entry(forms, 'complexselector', 'Complex selector', AppsListRegular, 'Escolha com conteúdo próprio.'),
    entry(forms, 'transferlist', 'Transfer list', ArrowSwapRegular, 'Disponíveis e escolhidas.'),
    entry(forms, 'listinput', 'List input', TextBulletListAddRegular, 'Editar uma pequena lista.'),
    entry(forms, 'field', 'Field', TextFieldRegular, 'Rótulo para qualquer controle.'),
    entry(forms, 'fieldstatus', 'Field status', ErrorCircleRegular, 'Mensagem de validação.'),
    entry(forms, 'inputgroup', 'Input group', GroupRegular, 'Campo com prefixo ou botão.'),
    entry(forms, 'formlayout', 'Form layout', FormRegular, 'Arranjo dos campos.'),
    entry(forms, 'indicator', 'Indicator', CircleRegular, 'A marca de seleção.'),
    entry(navigation, 'breadcrumbs', 'Breadcrumbs', ChevronDoubleRightRegular, 'A trilha até a página.'),
    entry(navigation, 'mobilenav', 'Mobile nav', PanelLeftExpandRegular, 'Gaveta para telas estreitas.'),
    entry(navigation, 'navicon', 'Nav icon', CircleSmallRegular, 'A marca no cabeçalho.'),
    entry(navigation, 'navmenu', 'Nav menu', TextBulletListRegular, 'Menu do título.'),
    entry(navigation, 'outline', 'Outline', DocumentBulletListRegular, 'Sumário da página.'),
    entry(navigation, 'pagination', 'Pagination', MoreHorizontalRegular, 'Páginas de uma lista.'),
    entry(navigation, 'sidenav', 'Side nav', PanelLeftRegular, 'Navegação lateral.'),
    entry(navigation, 'stepper', 'Stepper', StepsRegular, 'Etapas de um processo.'),
    entry(navigation, 'tablist', 'Tab list', TabDesktopRegular, 'Abas.'),
    entry(navigation, 'topnav', 'Top nav', PanelTopContractRegular, 'Barra do topo.'),
    entry(content, 'avatar', 'Avatar', PersonRegular, 'Uma pessoa ou equipe.'),
    entry(content, 'avatargroup', 'Avatar group', PeopleRegular, 'Várias pessoas.'),
    entry(content, 'blockquote', 'Blockquote', TextQuoteRegular, 'Trecho citado.'),
    entry(content, 'citation', 'Citation', BookInformationRegular, 'A fonte ao lado.'),
    entry(content, 'code', 'Code', CodeRegular, 'Código na frase.'),
    entry(content, 'codeblock', 'Code block', CodeBlockRegular, 'Código em bloco.'),
    entry(content, 'codediff', 'Code diff', BranchCompareRegular, 'O que mudou.'),
    entry(content, 'emptystate', 'Empty state', MailInboxRegular, 'Quando não há dados.'),
    entry(content, 'icon', 'Icon', IconsRegular, 'Símbolos.'),
    entry(content, 'kbd', 'Kbd', KeyboardRegular, 'Atalhos de teclado.'),
    entry(content, 'markdown', 'Markdown', MarkdownRegular, 'Texto em Markdown.'),
    entry(content, 'text', 'Text', TextTRegular, 'Texto por papel.'),
    entry(content, 'heading', 'Heading', TextHeader1Regular, 'Títulos.'),
    entry(content, 'thumbnail', 'Thumbnail', ImageRegular, 'Miniatura de anexo.'),
    entry(content, 'timer', 'Timer', TimerRegular, 'Tempo decorrido.'),
    entry(content, 'timestamp', 'Timestamp', CalendarDateRegular, 'Data legível.'),
    entry(content, 'token', 'Token', TagRegular, 'Etiqueta.'),
    entry(layout, 'appshell', 'App shell', WindowRegular, 'A moldura da aplicação.'),
    entry(layout, 'aspectratio', 'Aspect ratio', RatioOneToOneRegular, 'Proporção fixa.'),
    entry(layout, 'card', 'Card', CardUiRegular, 'Um item independente.'),
    entry(layout, 'carousel', 'Carousel', SlideMultipleRegular, 'Fileira que rola.'),
    entry(layout, 'center', 'Center', AlignCenterHorizontalRegular, 'Conteúdo no meio.'),
    entry(layout, 'clickablecard', 'Clickable card', CursorClickRegular, 'Cartão que abre algo.'),
    entry(layout, 'collapsible', 'Collapsible', ChevronDownUpRegular, 'Mostrar e esconder.'),
    entry(layout, 'divider', 'Divider', LineHorizontal1Regular, 'Separação.'),
    entry(layout, 'grid', 'Grid', GridRegular, 'Linhas e colunas.'),
    entry(layout, 'layout', 'Layout', LayoutColumnTwoRegular, 'Cinco regiões.'),
    entry(layout, 'resizable', 'Resizable', ResizeRegular, 'Painel ajustável.'),
    entry(layout, 'scrollablearea', 'Scrollable area', ArrowSortRegular, 'Rolagem acessível.'),
    entry(layout, 'section', 'Section', LayoutRowTwoRegular, 'Região da página.'),
    entry(layout, 'selectablecard', 'Selectable card', CheckboxCheckedRegular, 'Cartão que se marca.'),
    entry(layout, 'selectablecardgroup', 'Selectable card group', AppsRegular, 'Escolha em cartões.'),
    entry(layout, 'stack', 'Stack', StackRegular, 'Em linha ou coluna.'),
  ],
}
