import {
  SpacebarRegular, ColumnDoubleCompareRegular, ColumnTripleRegular, CursorClickRegular, IconsRegular, LayoutColumnTwoRegular, LineHorizontal1Regular, AddCircleRegular, ArrowAutofitWidthRegular, TableSimpleRegular, TextFontSizeRegular,
  LinkRegular, ChevronRightRegular, ChevronDownRegular, NavigationRegular, MoreHorizontalRegular, StepsRegular, TabDesktopRegular,
  TextBulletListSquareSearchRegular, TextBulletListTreeRegular, CheckboxCheckedRegular, ColorRegular, CalendarLtrRegular, ClipboardTextEditRegular, TextboxRegular, NumberSymbolRegular, ClockRegular,
  ArrowSwapRegular, ArrowUploadRegular, ChevronUpDownRegular, MentionRegular, OptionsRegular, OrganizationRegular, RadioButtonRegular, StarRegular, ToggleRightRegular,
  PersonCircleRegular, AlertBadgeRegular, CalendarMonthRegular, SquareShadowRegular, SlideMultipleRegular, ChevronDownUpRegular, DocumentTextRegular, BoxRegular, ImageRegular, ListRegular,
  ChatRegular, QrCodeRegular, SelectAllOnRegular, DataTrendingRegular, TableRegular, TagRegular, TimelineRegular, ChatHelpRegular, CompassNorthwestRegular, BranchForkRegular,
} from '@fluentui/react-icons'
import type { ComponentEntry, DesignSystem } from '../types'

const general = 'Geral'
const layout = 'Leiaute'
const navigation = 'Navegação'
const entryData = 'Entrada de dados'
const display = 'Exibição de dados'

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
  categories: [general, layout, navigation, entryData, display],
  loadFrame: () => import('./Frame'),
  components: [
    entry(general, 'button', 'Button', CursorClickRegular, 'Dispara uma ação, em cinco níveis de ênfase.'),
    entry(general, 'float-button', 'FloatButton', AddCircleRegular, 'Botão que flutua sobre a página.'),
    entry(general, 'icon', 'Icon', IconsRegular, 'Ícones SVG em três estilos.'),
    entry(general, 'typography', 'Typography', TextFontSizeRegular, 'Títulos, parágrafos e trechos.'),
    entry(layout, 'divider', 'Divider', LineHorizontal1Regular, 'Linha que separa conteúdo.'),
    entry(layout, 'flex', 'Flex', ArrowAutofitWidthRegular, 'Alinha blocos em linha ou coluna.'),
    entry(layout, 'grid', 'Grid', TableSimpleRegular, 'Linhas e colunas sobre 24 divisões.'),
    entry(layout, 'layout', 'Layout', LayoutColumnTwoRegular, 'Moldura da página: topo, lateral e rodapé.'),
    entry(layout, 'masonry', 'Masonry', ColumnTripleRegular, 'Colunas com blocos de alturas diferentes.'),
    entry(layout, 'space', 'Space', SpacebarRegular, 'Intervalo entre itens vizinhos.'),
    entry(layout, 'splitter', 'Splitter', ColumnDoubleCompareRegular, 'Painéis que se redimensionam.'),
    entry(navigation, 'anchor', 'Anchor', LinkRegular, 'Links para partes da mesma página.'),
    entry(navigation, 'breadcrumb', 'Breadcrumb', ChevronRightRegular, 'Caminho até a página atual.'),
    entry(navigation, 'dropdown', 'Dropdown', ChevronDownRegular, 'Ações guardadas num menu.'),
    entry(navigation, 'menu', 'Menu', NavigationRegular, 'Navegação no topo ou na lateral.'),
    entry(navigation, 'pagination', 'Pagination', MoreHorizontalRegular, 'Divide uma lista em páginas.'),
    entry(navigation, 'steps', 'Steps', StepsRegular, 'Etapas de uma tarefa em ordem.'),
    entry(navigation, 'tabs', 'Tabs', TabDesktopRegular, 'Alterna partes do mesmo assunto.'),
    entry(entryData, 'auto-complete', 'AutoComplete', TextBulletListSquareSearchRegular, 'Texto livre com sugestões.'),
    entry(entryData, 'cascader', 'Cascader', TextBulletListTreeRegular, 'Escolha em níveis encadeados.'),
    entry(entryData, 'checkbox', 'Checkbox', CheckboxCheckedRegular, 'Marca uma ou várias opções.'),
    entry(entryData, 'color-picker', 'ColorPicker', ColorRegular, 'Escolha livre de cor.'),
    entry(entryData, 'date-picker', 'DatePicker', CalendarLtrRegular, 'Data ou período num calendário.'),
    entry(entryData, 'form', 'Form', ClipboardTextEditRegular, 'Valores, validação e erros.'),
    entry(entryData, 'input', 'Input', TextboxRegular, 'Campo de texto e variações.'),
    entry(entryData, 'input-number', 'InputNumber', NumberSymbolRegular, 'Quantidades com limites e passo.'),
    entry(entryData, 'mentions', 'Mentions', MentionRegular, 'Cita pessoas com @ no texto.'),
    entry(entryData, 'radio', 'Radio', RadioButtonRegular, 'Uma opção entre poucas.'),
    entry(entryData, 'rate', 'Rate', StarRegular, 'Avaliação em estrelas.'),
    entry(entryData, 'select', 'Select', ChevronUpDownRegular, 'Lista de seleção com busca.'),
    entry(entryData, 'slider', 'Slider', OptionsRegular, 'Valor ou intervalo numa faixa.'),
    entry(entryData, 'switch', 'Switch', ToggleRightRegular, 'Liga e desliga na hora.'),
    entry(entryData, 'time-picker', 'TimePicker', ClockRegular, 'Escolha de horário.'),
    entry(entryData, 'transfer', 'Transfer', ArrowSwapRegular, 'Passa itens entre duas colunas.'),
    entry(entryData, 'tree-select', 'TreeSelect', OrganizationRegular, 'Seleção numa árvore.'),
    entry(entryData, 'upload', 'Upload', ArrowUploadRegular, 'Envio de arquivos.'),
    entry(display, 'avatar', 'Avatar', PersonCircleRegular, 'Pessoa ou coisa em imagem ou letras.'),
    entry(display, 'badge', 'Badge', AlertBadgeRegular, 'Contador ou ponto de situação.'),
    entry(display, 'calendar', 'Calendar', CalendarMonthRegular, 'Dados organizados por data.'),
    entry(display, 'card', 'Card', SquareShadowRegular, 'Um assunto num bloco.'),
    entry(display, 'carousel', 'Carousel', SlideMultipleRegular, 'Conteúdos alternados no mesmo espaço.'),
    entry(display, 'collapse', 'Collapse', ChevronDownUpRegular, 'Painéis que abrem e fecham.'),
    entry(display, 'descriptions', 'Descriptions', DocumentTextRegular, 'Pares de rótulo e valor.'),
    entry(display, 'empty', 'Empty', BoxRegular, 'Quando não há o que mostrar.'),
    entry(display, 'image', 'Image', ImageRegular, 'Imagem com ampliação.'),
    entry(display, 'listy', 'Listy', ListRegular, 'Lista longa com grupos.'),
    entry(display, 'popover', 'Popover', ChatRegular, 'Cartão flutuante com detalhes.'),
    entry(display, 'qr-code', 'QRCode', QrCodeRegular, 'Endereço em código QR.'),
    entry(display, 'segmented', 'Segmented', SelectAllOnRegular, 'Uma opção entre poucas.'),
    entry(display, 'statistic', 'Statistic', DataTrendingRegular, 'Número em destaque.'),
    entry(display, 'table', 'Table', TableRegular, 'Linhas e colunas de dados.'),
    entry(display, 'tag', 'Tag', TagRegular, 'Rótulo que classifica.'),
    entry(display, 'timeline', 'Timeline', TimelineRegular, 'Acontecimentos em ordem.'),
    entry(display, 'tooltip', 'Tooltip', ChatHelpRegular, 'Dica ao passar o mouse.'),
    entry(display, 'tour', 'Tour', CompassNorthwestRegular, 'Apresentação passo a passo.'),
    entry(display, 'tree', 'Tree', BranchForkRegular, 'Hierarquia que abre e fecha.'),
  ],
}
