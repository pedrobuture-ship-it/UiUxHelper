import {
  AlignTopRegular, ArrowCircleUpRegular, ChevronDownRegular, ChevronRightRegular, CursorClickRegular, GridRegular, LinkSquareRegular, MoreHorizontalRegular, NavigationRegular, PanelRightRegular, StepsRegular, TabDesktopRegular, IconsRegular, LineHorizontal1Regular, LinkRegular, PanelLeftRegular, ResizeRegular, SettingsRegular, TextFontSizeRegular,
  CheckboxCheckedRegular, TextboxRegular, TextboxSettingsRegular, NumberSymbolRegular, RadioButtonRegular, ArrowAutofitWidthRegular, OptionsRegular, ToggleLeftRegular, TagRegular, TextFieldRegular,
  TextBulletListSquareSearchRegular, TextBulletListTreeRegular, CaretDownRegular, TextboxAlignTopRegular, ArrowSwapRegular, OrganizationRegular,
  ColorRegular, CalendarLtrRegular, FormRegular, ClockRegular, ArrowUploadRegular,
  PersonCircleRegular, AlertBadgeRegular, CalendarMonthRegular, CardUiRegular, ChevronDownUpRegular, CommentRegular, TextBulletListRegular, MailInboxRegular, ImageRegular, ZoomInRegular, AppsListRegular, SpinnerIosRegular,
} from '@fluentui/react-icons'
import type { ComponentEntry, DesignSystem } from '../types'

const basics = 'Básicos'
const layout = 'Leiaute'
const navigation = 'Navegação'
const forms = 'Formulários'
const data = 'Exibição de dados'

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
  categories: [basics, layout, navigation, forms, data],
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
    entry(forms, 'auto-complete', 'AutoComplete', TextBulletListSquareSearchRegular, 'Sugere enquanto se digita.'),
    entry(forms, 'cascader', 'Cascader', TextBulletListTreeRegular, 'Escolha nível a nível.'),
    entry(forms, 'checkbox', 'Checkbox', CheckboxCheckedRegular, 'Várias escolhas de um conjunto.'),
    entry(forms, 'color-picker', 'ColorPicker', ColorRegular, 'Escolhe uma cor.'),
    entry(forms, 'date-picker', 'DatePicker', CalendarLtrRegular, 'Data ou período.'),
    entry(forms, 'form', 'Form', FormRegular, 'Campos, regras e envio.'),
    entry(forms, 'input', 'Input', TextboxRegular, 'Texto curto.'),
    entry(forms, 'input-adornment', 'InputAdornment', TextboxSettingsRegular, 'Complementos antes e depois do campo.'),
    entry(forms, 'input-number', 'InputNumber', NumberSymbolRegular, 'Número com botões de ajuste.'),
    entry(forms, 'radio', 'Radio', RadioButtonRegular, 'Uma escolha entre poucas.'),
    entry(forms, 'range-input', 'RangeInput', ArrowAutofitWidthRegular, 'Começo e fim num campo só.'),
    entry(forms, 'select', 'Select', CaretDownRegular, 'Escolhe numa lista.'),
    entry(forms, 'select-input', 'SelectInput', TextboxAlignTopRegular, 'Caixa com painel próprio.'),
    entry(forms, 'slider', 'Slider', OptionsRegular, 'Número pela posição numa trilha.'),
    entry(forms, 'switch', 'Switch', ToggleLeftRegular, 'Liga ou desliga na hora.'),
    entry(forms, 'tag-input', 'TagInput', TagRegular, 'Vários valores como etiquetas.'),
    entry(forms, 'textarea', 'Textarea', TextFieldRegular, 'Texto longo.'),
    entry(forms, 'time-picker', 'TimePicker', ClockRegular, 'Horário.'),
    entry(forms, 'transfer', 'Transfer', ArrowSwapRegular, 'Move itens entre duas listas.'),
    entry(forms, 'tree-select', 'TreeSelect', OrganizationRegular, 'Escolha numa árvore.'),
    entry(forms, 'upload', 'Upload', ArrowUploadRegular, 'Envio de arquivos.'),
    entry(data, 'avatar', 'Avatar', PersonCircleRegular, 'Identifica pessoas e projetos.'),
    entry(data, 'badge', 'Badge', AlertBadgeRegular, 'Ponto ou número de aviso.'),
    entry(data, 'calendar', 'Calendar', CalendarMonthRegular, 'Datas e compromissos.'),
    entry(data, 'card', 'Card', CardUiRegular, 'Bloco de um assunto.'),
    entry(data, 'collapse', 'Collapse', ChevronDownUpRegular, 'Painéis que abrem e fecham.'),
    entry(data, 'comment', 'Comment', CommentRegular, 'Comentários e respostas.'),
    entry(data, 'descriptions', 'Descriptions', TextBulletListRegular, 'Rótulos e valores de um registro.'),
    entry(data, 'empty', 'Empty', MailInboxRegular, 'Quando não há nada a mostrar.'),
    entry(data, 'image', 'Image', ImageRegular, 'Imagem com estados.'),
    entry(data, 'image-viewer', 'ImageViewer', ZoomInRegular, 'Amplia imagens.'),
    entry(data, 'list', 'List', AppsListRegular, 'Itens de mesma estrutura.'),
    entry(data, 'loading', 'Loading', SpinnerIosRegular, 'Espera em andamento.'),
  ],
}
