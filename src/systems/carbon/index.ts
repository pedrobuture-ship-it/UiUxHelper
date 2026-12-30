import { AccessibilityRegular, AddSquareRegular, AlertRegular, ArrowSyncCircleRegular, ArrowUploadRegular, BracesRegular, ButtonRegular, CalendarMonthRegular, CaretDownRegular, ChatBubblesQuestionRegular, CheckboxCheckedRegular, CheckmarkCircleRegular, ChevronCircleDownRegular, ChevronDoubleRightRegular, ChevronDownRegular, ClockRegular, CodeRegular, ColorBackgroundRegular, CommentRegular, CompassNorthwestRegular, CopyRegular, DataBarHorizontalRegular, DesignIdeasRegular, DocumentMultipleRegular, EmojiSparkleRegular, FormRegular, GridRegular, HourglassRegular, IconsRegular, LayerRegular, LayoutColumnTwoRegular, LightbulbRegular, LinkRegular, ListRegular, MoreCircleRegular, MoreHorizontalRegular, MoreVerticalRegular, MultiselectLtrRegular, NavigationRegular, NumberSymbolRegular, OptionsRegular, PaintBrushRegular, PanelLeftRegular, PasswordRegular, PlayCircleRegular, RadioButtonRegular, RatioOneToOneRegular, RowTripleRegular, SearchRegular, SparkleRegular, SpinnerIosRegular, SquareHintRegular, SquareRegular, SquareShadowRegular, StackRegular, StepsRegular, TabDesktopRegular, TableRegular, TagRegular, TextBulletListRegular, TextBulletListSquareRegular, TextBulletListTreeRegular, TextEditStyleRegular, TextFieldRegular, TextFontRegular, TextHeader1Regular, TextboxAlignTopRegular, TextboxRegular, ToggleLeftRegular, ToggleMultipleRegular, WindowHeaderHorizontalRegular, WindowRegular } from '@fluentui/react-icons'
import type { ComponentEntry, DesignSystem } from '../types'

const base = 'Fundamentos · Base'
const visual = 'Fundamentos · Visual'
const experience = 'Fundamentos · Conteúdo e experiência'
const basics = 'Básicos'
const forms = 'Formulários'
const structure = 'Estrutura e navegação'
const feedback = 'Sobreposição e avisos'

const modules = import.meta.glob<Awaited<ReturnType<ComponentEntry['load']>>>('./components/*.tsx')

const pageModules = import.meta.glob<Awaited<ReturnType<ComponentEntry['load']>>>('./pages/*.tsx')

const page = (category: string, id: string, name: string, icon: ComponentEntry['icon'], description: string): ComponentEntry => ({
  category,
  id,
  name,
  icon,
  description,
  load: pageModules[`./pages/${id}.tsx`],
})

const entry = (category: string, id: string, name: string, icon: ComponentEntry['icon'], description: string): ComponentEntry => ({
  category,
  id,
  name,
  icon,
  description,
  load: modules[`./components/${id}.tsx`],
})

export const carbon: DesignSystem = {
  id: 'carbon',
  name: 'Carbon',
  vendor: 'IBM',
  docsUrl: 'https://www.carbondesignsystem.com/',
  docs: [
    { kind: 'components', name: 'Componentes', url: 'https://www.carbondesignsystem.com/building-blocks/core/components/overview/components' },
    { kind: 'components', name: 'Storybook React', url: 'https://react.carbondesignsystem.com/' },
    { kind: 'foundations', name: 'Cores', url: 'https://www.carbondesignsystem.com/building-blocks/foundations/color/overview' },
    { kind: 'foundations', name: 'Acessibilidade', url: 'https://www.carbondesignsystem.com/building-blocks/foundations/accessibility/overview' },
    { kind: 'start', name: 'Começar a desenvolver', url: 'https://www.carbondesignsystem.com/getting-started/developing/overview' },
    { kind: 'repo', name: 'Código-fonte', url: 'https://github.com/carbon-design-system/carbon' },
  ],
  categories: [base, visual, experience, basics, forms, structure, feedback],
  loadFrame: () => import('./Frame'),
  components: [
    page(base, 'principles', 'Princípios', CompassNorthwestRegular, 'O que guia o Carbon.'),
    page(base, 'tokens', 'Tokens e temas', BracesRegular, 'Nomes, papéis e os quatro temas.'),
    page(base, 'accessibility', 'Acessibilidade', AccessibilityRegular, 'Contraste, teclado e leitor de tela.'),
    page(base, 'start-design', 'Começar: design', DesignIdeasRegular, 'Kits do Figma.'),
    page(base, 'start-develop', 'Começar: código', CodeRegular, 'Instalar e usar em React.'),
    page(visual, 'color', 'Cor', ColorBackgroundRegular, 'Paleta, tokens e estados.'),
    page(visual, 'layers', 'Camadas', SquareShadowRegular, 'Profundidade pela cor.'),
    page(visual, 'typography', 'Tipografia', TextFontRegular, 'IBM Plex e os tokens de tipo.'),
    page(visual, '2x-grid', '2x Grid', LayoutColumnTwoRegular, 'Grade e pontos de quebra.'),
    page(visual, 'spacing', 'Espaçamento', RowTripleRegular, 'A escala de espaço.'),
    page(visual, 'iconography', 'Ícones', EmojiSparkleRegular, 'Ícones e pictogramas.'),
    page(visual, 'motion', 'Movimento', PlayCircleRegular, 'Durações e curvas.'),
    page(experience, 'content', 'Escrita', TextEditStyleRegular, 'Como escrever a interface.'),
    page(experience, 'loading-pattern', 'Carregamento', HourglassRegular, 'O que mostrar na espera.'),
    page(experience, 'emptystates', 'Estados vazios', SquareHintRegular, 'Quando não há o que mostrar.'),
    page(experience, 'forms-pattern', 'Formulários', FormRegular, 'Pedir dados sem atrito.'),
    page(experience, 'notifications', 'Avisos', AlertRegular, 'Qual aviso usar.'),
    page(experience, 'status', 'Status', CheckmarkCircleRegular, 'Indicadores de gravidade.'),
    entry(basics, 'button', 'Button', ButtonRegular, 'Dispara uma ação.'),
    entry(basics, 'iconbutton', 'Icon button', AddSquareRegular, 'Botão só com ícone e dica.'),
    entry(basics, 'combobutton', 'Combo button', ChevronDownRegular, 'Ação principal e variações.'),
    entry(basics, 'menubutton', 'Menu button', MoreCircleRegular, 'Botão que abre ações.'),
    entry(basics, 'copybutton', 'Copy button', CopyRegular, 'Copia um texto e confirma.'),
    entry(basics, 'link', 'Link', LinkRegular, 'Leva a outro lugar.'),
    entry(basics, 'tag', 'Tag', TagRegular, 'Categoriza e filtra.'),
    entry(basics, 'icon', 'Icons', IconsRegular, 'Biblioteca de ícones.'),
    entry(basics, 'ailabel', 'AI label', SparkleRegular, 'Marca e explica o que é de IA.'),
    entry(basics, 'heading', 'Heading', TextHeader1Regular, 'Títulos com nível automático.'),
    entry(basics, 'list', 'List', TextBulletListRegular, 'Listas ordenadas ou não.'),
    entry(basics, 'codesnippet', 'Code snippet', CodeRegular, 'Código com botão de copiar.'),
    entry(basics, 'loading', 'Loading', SpinnerIosRegular, 'Espera sem previsão.'),
    entry(basics, 'inlineloading', 'Inline loading', ArrowSyncCircleRegular, 'Andamento de uma ação.'),
    entry(basics, 'skeleton', 'Skeleton', SquareHintRegular, 'Silhueta enquanto carrega.'),
    entry(basics, 'aspectratio', 'Aspect ratio', RatioOneToOneRegular, 'Proporção fixa.'),
    entry(forms, 'textinput', 'Text input', TextboxRegular, 'Uma linha de texto.'),
    entry(forms, 'textarea', 'Text area', TextboxAlignTopRegular, 'Texto longo.'),
    entry(forms, 'passwordinput', 'Password input', PasswordRegular, 'Senha com mostrar.'),
    entry(forms, 'numberinput', 'Number input', NumberSymbolRegular, 'Número em passos.'),
    entry(forms, 'checkbox', 'Checkbox', CheckboxCheckedRegular, 'Várias escolhas.'),
    entry(forms, 'radiobutton', 'Radio button', RadioButtonRegular, 'Uma escolha entre poucas.'),
    entry(forms, 'toggle', 'Toggle', ToggleLeftRegular, 'Liga e desliga.'),
    entry(forms, 'select', 'Select', CaretDownRegular, 'Lista nativa.'),
    entry(forms, 'dropdown', 'Dropdown', TextBulletListSquareRegular, 'Lista do Carbon.'),
    entry(forms, 'combobox', 'Combo box', TextFieldRegular, 'Lista com busca.'),
    entry(forms, 'multiselect', 'Multiselect', MultiselectLtrRegular, 'Várias numa lista.'),
    entry(forms, 'search', 'Search', SearchRegular, 'Campo de busca.'),
    entry(forms, 'slider', 'Slider', OptionsRegular, 'Valor numa faixa.'),
    entry(forms, 'datepicker', 'Date picker', CalendarMonthRegular, 'Datas e períodos.'),
    entry(forms, 'timepicker', 'Time picker', ClockRegular, 'Hora e fuso.'),
    entry(forms, 'fileuploader', 'File uploader', ArrowUploadRegular, 'Envio de arquivos.'),
    entry(forms, 'form', 'Form', FormRegular, 'Organiza os campos.'),
    entry(structure, 'accordion', 'Accordion', ChevronCircleDownRegular, 'Seções que abrem e fecham.'),
    entry(structure, 'breadcrumb', 'Breadcrumb', ChevronDoubleRightRegular, 'Onde a página está.'),
    entry(structure, 'containedlist', 'Contained list', TextBulletListSquareRegular, 'Lista com título e ações.'),
    entry(structure, 'contentswitcher', 'Content switcher', ToggleMultipleRegular, 'Outra visão do mesmo conteúdo.'),
    entry(structure, 'datatable', 'Data table', TableRegular, 'Tabela com ordenação e seleção.'),
    entry(structure, 'grid', 'Grid', GridRegular, 'A 2x Grid.'),
    entry(structure, 'pagination', 'Pagination', DocumentMultipleRegular, 'Páginas de uma tabela.'),
    entry(structure, 'paginationnav', 'Pagination nav', MoreHorizontalRegular, 'Páginas numeradas.'),
    entry(structure, 'progressindicator', 'Progress indicator', StepsRegular, 'Passos de um processo.'),
    entry(structure, 'sidenav', 'UI shell: lateral', PanelLeftRegular, 'Navegação do produto.'),
    entry(structure, 'uiheader', 'UI shell: cabeçalho', WindowHeaderHorizontalRegular, 'Cabeçalho e painel direito.'),
    entry(structure, 'stack', 'Stack', StackRegular, 'Espaçamento entre blocos.'),
    entry(structure, 'structuredlist', 'Structured list', ListRegular, 'Comparar poucas informações.'),
    entry(structure, 'tabs', 'Tabs', TabDesktopRegular, 'Conteúdos no mesmo lugar.'),
    entry(structure, 'tile', 'Tile', SquareRegular, 'O cartão do Carbon.'),
    entry(structure, 'treeview', 'Tree view', TextBulletListTreeRegular, 'Hierarquia.'),
    entry(feedback, 'menu', 'Menu', NavigationRegular, 'Menu de contexto.'),
    entry(feedback, 'modal', 'Modal', WindowRegular, 'Janela de decisão.'),
    entry(feedback, 'notification', 'Notification', AlertRegular, 'Na página, toast ou com ação.'),
    entry(feedback, 'overflowmenu', 'Overflow menu', MoreVerticalRegular, 'Ações nos três pontos.'),
    entry(feedback, 'popover', 'Popover', CommentRegular, 'Camada flutuante.'),
    entry(feedback, 'progressbar', 'Progress bar', DataBarHorizontalRegular, 'Andamento com valor.'),
    entry(feedback, 'toggletip', 'Toggletip', LightbulbRegular, 'Ajuda que abre no clique.'),
    entry(feedback, 'tooltip', 'Tooltip', ChatBubblesQuestionRegular, 'Dica ao passar o mouse.'),
    entry(feedback, 'theme', 'Theme', PaintBrushRegular, 'Os quatro temas.'),
    entry(feedback, 'layer', 'Layer', LayerRegular, 'Camadas de fundo.'),
  ],
}
