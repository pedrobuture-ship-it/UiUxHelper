import {
  AlertRegular, ArrowRightRegular, ArrowUploadRegular, CalendarLtrRegular, CheckboxCheckedRegular, ChevronDownRegular, ChevronDownUpRegular, ChevronRightRegular, ColumnTripleRegular, ContentViewRegular, CursorClickRegular, InfoRegular, LineHorizontal1Regular, ListRegular, MoreHorizontalRegular, NavigationRegular, PanelBottomRegular, PersonCircleRegular, PersonRegular, RadioButtonRegular, ShapesRegular, SparkleRegular, SpinnerIosRegular, SquareRegular, SquareShadowRegular, StepsRegular, TabDesktopRegular, TableRegular, TagRegular, TextBulletListRegular, TextBulletListSquareSearchRegular, TextBulletListTreeRegular, TextDirectionHorizontalRightRegular, TextboxMoreRegular, TextboxRegular, ToggleRightRegular, TooltipQuoteRegular, WindowHeaderHorizontalRegular, WindowRegular,
} from '@fluentui/react-icons'
import type { ComponentEntry, DesignSystem } from '../types'

const basics = 'Básicos'
const forms = 'Formulários'
const navigation = 'Navegação'
const content = 'Conteúdo e layout'
const overlays = 'Sobreposição e avisos'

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

export const govbr: DesignSystem = {
  id: 'govbr',
  name: 'GOV.BR',
  vendor: 'Governo do Brasil',
  color: '#1351b4',
  mark: 'BR',
  group: 'Governo',
  docsUrl: 'https://www.gov.br/ds/home',
  docs: [
    { kind: 'components', name: 'Componentes', url: 'https://www.gov.br/ds/components/visao-geral' },
    { kind: 'components', name: 'Storybook React', url: 'https://govbr-ds.gitlab.io/bibliotecas/react-components/' },
    { kind: 'foundations', name: 'Fundamentos visuais', url: 'https://www.gov.br/ds/fundamentos-visuais/visao-geral' },
    { kind: 'foundations', name: 'Princípios', url: 'https://www.gov.br/ds/introducao/principios' },
    { kind: 'foundations', name: 'Acessibilidade', url: 'https://www.gov.br/ds/acessibilidade' },
    { kind: 'start', name: 'Como começar', url: 'https://www.gov.br/ds/como-comecar/introducao' },
    { kind: 'repo', name: 'Código-fonte', url: 'https://gitlab.com/govbr-ds/bibliotecas/react-components' },
  ],
  categories: [basics, forms, navigation, content, overlays],
  loadFrame: () => import('./Frame'),
  components: [
    entry(basics, 'button', 'Button', CursorClickRegular, 'Ações, com três níveis de ênfase.'),
    entry(basics, 'magic-button', 'Magic Button', SparkleRegular, 'O destaque de uma única ação.'),
    entry(basics, 'sign-in', 'Sign In', PersonCircleRegular, 'Botão de entrada na conta.'),
    entry(basics, 'tag', 'Tag', TagRegular, 'Rótulo de situação, categoria ou quantidade.'),
    entry(basics, 'avatar', 'Avatar', PersonRegular, 'Representa uma pessoa.'),
    entry(basics, 'divider', 'Divider', LineHorizontal1Regular, 'Separa grupos de conteúdo.'),
    entry(basics, 'tooltip', 'Tooltip', TooltipQuoteRegular, 'Esclarecimento curto ao passar o mouse.'),
    entry(basics, 'loading', 'Loading', SpinnerIosRegular, 'Indica que o sistema está trabalhando.'),
    entry(basics, 'skeleton', 'Skeleton', SquareRegular, 'Desenho do conteúdo que está carregando.'),
    entry(forms, 'input', 'Input', TextboxRegular, 'Campo de texto de uma linha.'),
    entry(forms, 'textarea', 'Textarea', TextboxMoreRegular, 'Texto longo e livre.'),
    entry(forms, 'checkbox', 'Checkbox', CheckboxCheckedRegular, 'Liga ou desliga uma opção.'),
    entry(forms, 'checkbox-group', 'Checkbox Group', TextBulletListTreeRegular, 'Várias opções sob um título.'),
    entry(forms, 'radio', 'Radio', RadioButtonRegular, 'Uma opção que exclui as outras.'),
    entry(forms, 'radio-group', 'Radio Group', TextBulletListRegular, 'Escolha única a partir de uma lista.'),
    entry(forms, 'switch', 'Switch', ToggleRightRegular, 'Liga e desliga na hora.'),
    entry(forms, 'select', 'Select', ChevronDownRegular, 'Lista de seleção com busca.'),
    entry(forms, 'select-standard', 'Select Standard', ListRegular, 'A lista nativa do navegador.'),
    entry(forms, 'datetimepicker', 'DateTimePicker', CalendarLtrRegular, 'Data e hora com calendário.'),
    entry(forms, 'upload', 'Upload', ArrowUploadRegular, 'Envio de arquivos.'),
    entry(navigation, 'header', 'Header', WindowHeaderHorizontalRegular, 'Cabeçalho do serviço, com busca e entrada.'),
    entry(navigation, 'menu', 'Menu', NavigationRegular, 'Navegação lateral.'),
    entry(navigation, 'breadcrumbs', 'Breadcrumbs', ChevronRightRegular, 'Caminho até a página atual.'),
    entry(navigation, 'pagination', 'Pagination', MoreHorizontalRegular, 'Divide muitos resultados.'),
    entry(navigation, 'tabs', 'Tabs', TabDesktopRegular, 'Alterna partes do mesmo assunto.'),
    entry(navigation, 'step', 'Step', StepsRegular, 'Em que etapa do processo se está.'),
    entry(navigation, 'wizard', 'Wizard', ArrowRightRegular, 'Tarefa longa em etapas.'),
    entry(navigation, 'skip-link', 'Skip Link', TextDirectionHorizontalRightRegular, 'Atalhos para pular ao conteúdo.'),
    entry(navigation, 'footer', 'Footer', PanelBottomRegular, 'Rodapé com mapa de links.'),
    entry(content, 'accordion', 'Accordion', ChevronDownUpRegular, 'Blocos que abrem e fecham.'),
    entry(content, 'card', 'Card', SquareShadowRegular, 'Um assunto e suas ações num bloco.'),
    entry(content, 'carousel', 'Carousel', ColumnTripleRegular, 'Destaques alternados no mesmo espaço.'),
    entry(content, 'list', 'List', TextBulletListSquareSearchRegular, 'Itens parecidos em sequência.'),
    entry(content, 'item', 'Item', MoreHorizontalRegular, 'A linha de uma lista ou menu.'),
    entry(content, 'table', 'Table', TableRegular, 'Dados em linhas e colunas.'),
    entry(overlays, 'message', 'Message', InfoRegular, 'Resultado de ação ou condição do serviço.'),
    entry(overlays, 'modal', 'Modal', WindowRegular, 'Interrompe para pedir uma decisão.'),
    entry(overlays, 'notification', 'Notification', AlertRegular, 'Painel de avisos para a pessoa.'),
    entry(overlays, 'cookiebar', 'Cookiebar', ShapesRegular, 'Pede consentimento de cookies.'),
    entry(overlays, 'scrim', 'Scrim', ContentViewRegular, 'Película para focar ou bloquear.'),
  ],
}
