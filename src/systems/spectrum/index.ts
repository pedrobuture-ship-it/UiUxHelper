import {
  AccessibilityRegular, AlertRegular, AppsRegular, ArrowAutofitWidthRegular, ArrowBidirectionalLeftRightRegular, ArrowDownloadRegular, ArrowSyncRegular, ArrowUploadRegular, AttachRegular, BookOpenRegular, BracesRegular, ButtonRegular, CalendarAddRegular, CalendarEditRegular, CalendarLtrRegular, CalendarMonthRegular, CalendarWeekNumbersRegular, ChatRegular, CheckboxCheckedRegular, ChevronCircleDownRegular, ChevronDownRegular, ChevronDownUpRegular, ChevronRightRegular, CircleRegular, CircleSmallRegular, ClockRegular, CodeRegular, ColumnTripleRegular, CommentRegular, CompassNorthwestRegular, CursorClickRegular, DesignIdeasRegular, DismissRegular, DocumentRegular, FlashRegular, FormRegular, FullScreenMaximizeRegular, GaugeRegular, GlobeRegular, GridDotsRegular, GridRegular, GroupRegular, IconsRegular, ImageRegular, InfoRegular, LightbulbFilamentRegular, LineHorizontal1Regular, LineHorizontal3Regular, LinkRegular, LinkSquareRegular, ListRegular, MoreHorizontalRegular, NavigationRegular, NumberCircle1Regular, NumberSymbolRegular, NumberSymbolSquareRegular, OptionsRegular, PaintBrushRegular, PanelBottomRegular, PanelLeftContractRegular, PanelLeftRegular, PeopleRegular, PersonChatRegular, PersonRegular, QuestionCircleRegular, RadioButtonRegular, RibbonRegular, SearchRegular, SearchSparkleRegular, SendRegular, SettingsRegular, ShapesRegular, SparkleRegular, SpinnerIosRegular, SquareHintRegular, SquareRegular, SquareShadowRegular, TabDesktopRegular, TableRegular, TagMultipleRegular, TagRegular, TextBoldRegular, TextBulletListSquareSearchRegular, TextBulletListTreeRegular, TextParagraphRegular, TextboxMoreRegular, TextboxRegular, ThumbLikeRegular, ToggleLeftRegular, ToggleRightRegular, TooltipQuoteRegular, WarningRegular, WindowNewRegular, WindowRegular,
} from '@fluentui/react-icons'
import type { ComponentEntry, DesignSystem } from '../types'
// A ordem das camadas do CSS da biblioteca precisa vir antes de qualquer componente.
import './layers.css'

const principios = 'Fundamentos · Base'
const acoes = 'Ações'
const formularios = 'Formulários'
const datas = 'Datas e horas'
const cor = 'Cor'
const navegacao = 'Navegação'
const conteudo = 'Coleções e conteúdo'
const status = 'Status e avisos'
const sobreposicao = 'Sobreposição'
const ia = 'Conversa com IA'
const utilitarios = 'Utilitários'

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
const page = load('pages')

export const spectrum: DesignSystem = {
  id: 'spectrum',
  name: 'Spectrum 2',
  vendor: 'Adobe',
  color: '#d7261c',
  mark: 'Sp',
  group: 'Corporativo',
  docsUrl: 'https://react-spectrum.adobe.com/',
  docs: [
    { kind: 'components', name: 'Componentes React', url: 'https://react-spectrum.adobe.com/Button' },
    { kind: 'components', name: 'Componentes de IA', url: 'https://react-spectrum.adobe.com/ai-components' },
    { kind: 'foundations', name: 'Guia de design', url: 'https://spectrum.adobe.com/getting-started/introduction' },
    { kind: 'foundations', name: 'Cores', url: 'https://spectrum.adobe.com/foundations/color/colors' },
    { kind: 'foundations', name: 'Voz e tom', url: 'https://spectrum.adobe.com/content/voice-and-tone' },
    { kind: 'start', name: 'Instalação', url: 'https://react-spectrum.adobe.com/getting-started' },
    { kind: 'repo', name: 'Código-fonte', url: 'https://github.com/adobe/react-spectrum' },
  ],
  categories: [principios, acoes, formularios, datas, cor, navegacao, conteudo, status, sobreposicao, ia, utilitarios],
  loadFrame: () => import('./Frame'),
  components: [
    page(principios, 'principles', 'Princípios', CompassNorthwestRegular, 'Racional, humano e focado.'),
    page(principios, 'tokens', 'Tokens', BracesRegular, 'Nomes para cada decisão de design.'),
    page(principios, 'theming', 'Temas e estilos', PaintBrushRegular, 'Claro, escuro e a macro style().'),
    page(principios, 'accessibility', 'Acessibilidade', AccessibilityRegular, 'Design inclusivo e WCAG.'),
    page(principios, 'internationalization', 'Internacionalização', GlobeRegular, 'Idiomas, formatos e direção.'),
    page(principios, 'start-design', 'Começar: design', DesignIdeasRegular, 'Por onde começar a desenhar.'),
    page(principios, 'start-develop', 'Começar: código', CodeRegular, 'Instalar e usar em React.'),
    entry(acoes, 'button', 'Button', CursorClickRegular, 'Ações, com quatro níveis de ênfase e variantes especiais.'),
    entry(acoes, 'linkbutton', 'LinkButton', LinkSquareRegular, 'Um link com aparência de botão.'),
    entry(acoes, 'actionbutton', 'ActionButton', FlashRegular, 'Botão das tarefas do dia a dia.'),
    entry(acoes, 'actionbuttongroup', 'ActionButtonGroup', GroupRegular, 'Ações relacionadas num bloco.'),
    entry(acoes, 'buttongroup', 'ButtonGroup', ButtonRegular, 'Botões que se reorganizam quando falta espaço.'),
    entry(acoes, 'togglebutton', 'ToggleButton', ToggleLeftRegular, 'Liga e desliga um modo.'),
    entry(acoes, 'togglebuttongroup', 'ToggleButtonGroup', TextBoldRegular, 'Opções que ficam marcadas.'),
    entry(acoes, 'actionmenu', 'ActionMenu', MoreHorizontalRegular, 'O atalho para mais ações.'),
    entry(acoes, 'menu', 'Menu', NavigationRegular, 'Lista de ações a partir de um botão.'),
    entry(acoes, 'actionbar', 'ActionBar', PanelBottomRegular, 'Ações sobre os itens selecionados.'),
    entry(acoes, 'closebutton', 'CloseButton', DismissRegular, 'Fecha o bloco em que está.'),
    entry(acoes, 'filetrigger', 'FileTrigger', ArrowUploadRegular, 'Abre a janela de arquivos.'),
    entry(formularios, 'form', 'Form', FormRegular, 'Alinha e envia campos.'),
    entry(formularios, 'textfield', 'TextField', TextboxRegular, 'Texto de uma linha.'),
    entry(formularios, 'textarea', 'TextArea', TextboxMoreRegular, 'Texto de várias linhas.'),
    entry(formularios, 'numberfield', 'NumberField', NumberSymbolRegular, 'Números, com botões de passo.'),
    entry(formularios, 'searchfield', 'SearchField', SearchRegular, 'Campo de busca.'),
    entry(formularios, 'checkbox', 'Checkbox', CheckboxCheckedRegular, 'Marca uma opção.'),
    entry(formularios, 'checkboxgroup', 'CheckboxGroup', TextBulletListTreeRegular, 'Várias opções sob um rótulo.'),
    entry(formularios, 'radiogroup', 'RadioGroup', RadioButtonRegular, 'Uma opção entre poucas.'),
    entry(formularios, 'switch', 'Switch', ToggleRightRegular, 'Liga ou desliga uma preferência.'),
    entry(formularios, 'slider', 'Slider', OptionsRegular, 'Um valor numa faixa.'),
    entry(formularios, 'rangeslider', 'RangeSlider', ArrowAutofitWidthRegular, 'Um intervalo numa faixa.'),
    entry(formularios, 'picker', 'Picker', ChevronDownRegular, 'Escolha numa lista suspensa.'),
    entry(formularios, 'combobox', 'ComboBox', TextBulletListSquareSearchRegular, 'Lista suspensa com digitação.'),
    entry(formularios, 'selectboxgroup', 'SelectBoxGroup', GridRegular, 'Opções em caixas ilustradas.'),
    entry(formularios, 'segmentedcontrol', 'SegmentedControl', ColumnTripleRegular, 'Troca de visão.'),
    entry(formularios, 'dropzone', 'DropZone', ArrowDownloadRegular, 'Área para arrastar arquivos.'),
    entry(datas, 'calendar', 'Calendar', CalendarLtrRegular, 'Escolha de dias num mês.'),
    entry(datas, 'rangecalendar', 'RangeCalendar', CalendarMonthRegular, 'Escolha de um período.'),
    entry(datas, 'datefield', 'DateField', CalendarEditRegular, 'Data digitada por partes.'),
    entry(datas, 'timefield', 'TimeField', ClockRegular, 'Hora digitada por partes.'),
    entry(datas, 'datepicker', 'DatePicker', CalendarAddRegular, 'Campo de data com calendário.'),
    entry(datas, 'daterangepicker', 'DateRangePicker', CalendarWeekNumbersRegular, 'Período com calendário.'),
    entry(cor, 'colorarea', 'ColorArea', SquareRegular, 'Dois canais de cor num plano.'),
    entry(cor, 'colorslider', 'ColorSlider', LineHorizontal3Regular, 'Um canal de cor por vez.'),
    entry(cor, 'colorwheel', 'ColorWheel', CircleRegular, 'O matiz num círculo.'),
    entry(cor, 'colorfield', 'ColorField', NumberSymbolSquareRegular, 'Cor digitada em hexadecimal.'),
    entry(cor, 'colorswatch', 'ColorSwatch', SquareHintRegular, 'Amostra de uma cor.'),
    entry(cor, 'colorswatchpicker', 'ColorSwatchPicker', AppsRegular, 'Escolha numa paleta pronta.'),
    entry(navegacao, 'link', 'Link', LinkRegular, 'Leva a outro lugar.'),
    entry(navegacao, 'breadcrumbs', 'Breadcrumbs', ChevronRightRegular, 'Caminho até a página atual.'),
    entry(navegacao, 'tabs', 'Tabs', TabDesktopRegular, 'Partes do mesmo assunto.'),
    entry(navegacao, 'sidenav', 'SideNav', PanelLeftRegular, 'Navegação lateral.'),
    entry(navegacao, 'sidenavpanel', 'SideNavPanel', PanelLeftContractRegular, 'Lateral que recolhe para ícones.'),
    entry(navegacao, 'treeview', 'TreeView', TextBulletListTreeRegular, 'Hierarquia que abre e fecha.'),
    entry(conteudo, 'tableview', 'TableView', TableRegular, 'Dados em linhas e colunas.'),
    entry(conteudo, 'listview', 'ListView', ListRegular, 'Lista de itens com ações.'),
    entry(conteudo, 'cardview', 'CardView', GridDotsRegular, 'Coleção de cartões.'),
    entry(conteudo, 'card', 'Card', SquareShadowRegular, 'Resumo de um objeto.'),
    entry(conteudo, 'taggroup', 'TagGroup', TagMultipleRegular, 'Rótulos, filtros e categorias.'),
    entry(conteudo, 'accordion', 'Accordion', ChevronDownUpRegular, 'Várias seções que abrem e fecham.'),
    entry(conteudo, 'disclosure', 'Disclosure', ChevronCircleDownRegular, 'Uma seção que abre e fecha.'),
    entry(conteudo, 'divider', 'Divider', LineHorizontal1Regular, 'Separa grupos.'),
    entry(conteudo, 'avatar', 'Avatar', PersonRegular, 'Representa uma pessoa ou organização.'),
    entry(conteudo, 'avatargroup', 'AvatarGroup', PeopleRegular, 'Várias pessoas juntas.'),
    entry(conteudo, 'image', 'Image', ImageRegular, 'Imagem com carregamento e erro.'),
    entry(conteudo, 'labeledvalue', 'LabeledValue', TagRegular, 'Valor só de leitura, com rótulo.'),
    entry(conteudo, 'illustratedmessage', 'IllustratedMessage', DocumentRegular, 'Ilustração com mensagem.'),
    entry(conteudo, 'icons', 'Ícones', IconsRegular, 'Os ícones do pacote.'),
    entry(conteudo, 'illustrations', 'Ilustrações', ShapesRegular, 'As ilustrações do pacote.'),
    entry(status, 'badge', 'Badge', RibbonRegular, 'Metadado curto com cor.'),
    entry(status, 'notificationbadge', 'NotificationBadge', NumberCircle1Regular, 'Contagem sobre um botão.'),
    entry(status, 'statuslight', 'StatusLight', CircleSmallRegular, 'Ponto de cor com rótulo.'),
    entry(status, 'inlinealert', 'InlineAlert', InfoRegular, 'Aviso junto do conteúdo.'),
    entry(status, 'toast', 'Toast', AlertRegular, 'Aviso temporário.'),
    entry(status, 'progressbar', 'ProgressBar', ArrowBidirectionalLeftRightRegular, 'Andamento de uma operação.'),
    entry(status, 'progresscircle', 'ProgressCircle', SpinnerIosRegular, 'Andamento em pouco espaço.'),
    entry(status, 'meter', 'Meter', GaugeRegular, 'Uma quantidade dentro de um limite.'),
    entry(status, 'skeleton', 'Skeleton', SquareHintRegular, 'Desenho do que está carregando.'),
    entry(sobreposicao, 'dialog', 'Dialog', WindowRegular, 'Tarefa ou informação sobre a página.'),
    entry(sobreposicao, 'alertdialog', 'AlertDialog', WarningRegular, 'Confirmação de algo importante.'),
    entry(sobreposicao, 'customdialog', 'CustomDialog', WindowNewRegular, 'Diálogo com conteúdo livre.'),
    entry(sobreposicao, 'fullscreendialog', 'FullscreenDialog', FullScreenMaximizeRegular, 'Fluxos que pedem a tela toda.'),
    entry(sobreposicao, 'popover', 'Popover', TooltipQuoteRegular, 'Balão ligado a um botão.'),
    entry(sobreposicao, 'tooltip', 'Tooltip', CommentRegular, 'Nome ou dica curta.'),
    entry(sobreposicao, 'contextualhelp', 'ContextualHelp', QuestionCircleRegular, 'Explicação ao lado de um elemento.'),
    entry(ia, 'chat', 'Chat', ChatRegular, 'A conversa: rolagem e mensagens.'),
    entry(ia, 'promptfield', 'PromptField', SendRegular, 'Campo para pedir algo à IA.'),
    entry(ia, 'usermessage', 'UserMessage', PersonChatRegular, 'A fala da pessoa.'),
    entry(ia, 'responsestatus', 'ResponseStatus', ArrowSyncRegular, 'O que a IA está fazendo.'),
    entry(ia, 'messagefeedback', 'MessageFeedback', ThumbLikeRegular, 'Curtir ou não a resposta.'),
    entry(ia, 'messagesource', 'MessageSource', BookOpenRegular, 'As fontes de uma resposta.'),
    entry(ia, 'messagesuggestion', 'MessageSuggestion', LightbulbFilamentRegular, 'Próximos pedidos sugeridos.'),
    entry(ia, 'attachments', 'Attachments', AttachRegular, 'Anexos e visualização ampliada.'),
    entry(ia, 'aibutton', 'AIButton', SparkleRegular, 'Botão que inicia algo com IA.'),
    entry(ia, 'pixelloader', 'PixelLoader', GridDotsRegular, 'Animação enquanto a IA trabalha.'),
    entry(utilitarios, 'provider', 'Provider', SettingsRegular, 'Tema, idioma e roteador.'),
    entry(utilitarios, 'content', 'Heading, Text e afins', TextParagraphRegular, 'Elementos de conteúdo com espaços nomeados.'),
    entry(utilitarios, 'autocomplete', 'Autocomplete', SearchSparkleRegular, 'Filtra uma lista enquanto se digita.'),
  ],
}
