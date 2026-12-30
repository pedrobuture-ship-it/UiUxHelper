import {
  BranchRegular, ButtonRegular, CalendarClockRegular, ChatBubblesQuestionRegular, CircleSmallRegular,
  CursorClickRegular, KeyboardRegular, LinkRegular, MoreCircleRegular, NumberCircle1Regular, NumberSymbolRegular, PeopleRegular, PersonCircleRegular,
  StatusRegular, TagMultipleRegular, TagRegular, TextCaseTitleRegular, MoreHorizontalRegular, TextHeader1Regular, TextTRegular,
  TagDismissRegular, WindowRegular,
  CheckboxCheckedRegular, CheckboxPersonRegular, FormNewRegular, MultiselectLtrRegular, RadioButtonRegular, SearchRegular,
  SelectAllOnRegular, TextboxAlignTopRegular, TextboxRegular, TextboxSettingsRegular, ToggleLeftRegular, TabDesktopRegular,
} from '@fluentui/react-icons'
import type { ComponentEntry, DesignSystem } from '../types'

const basics = 'Básicos'
const forms = 'Formulários'
const feedback = 'Sobreposição e avisos'

const modules = import.meta.glob<Awaited<ReturnType<ComponentEntry['load']>>>('./components/*.tsx')

const entry = (category: string, id: string, name: string, icon: ComponentEntry['icon'], description: string): ComponentEntry => ({
  category,
  id,
  name,
  icon,
  description,
  load: modules[`./components/${id}.tsx`],
})

export const primer: DesignSystem = {
  id: 'primer',
  name: 'Primer',
  vendor: 'GitHub',
  docsUrl: 'https://primer.style/product/',
  docs: [
    { kind: 'components', name: 'Componentes', url: 'https://primer.style/product/components/' },
    { kind: 'foundations', name: 'Fundamentos', url: 'https://primer.style/product/getting-started/foundations/' },
    { kind: 'foundations', name: 'Primitivos (tokens)', url: 'https://primer.style/product/primitives/' },
    { kind: 'start', name: 'Começar com React', url: 'https://primer.style/product/getting-started/react/' },
    { kind: 'repo', name: 'Código-fonte', url: 'https://github.com/primer/react' },
  ],
  categories: [basics, forms, feedback],
  loadFrame: () => import('./Frame'),
  components: [
    entry(basics, 'button', 'Button', ButtonRegular, 'Dispara uma ação.'),
    entry(basics, 'iconbutton', 'Icon button', CircleSmallRegular, 'Botão só com ícone.'),
    entry(basics, 'linkbutton', 'Link button', CursorClickRegular, 'Link com cara de botão.'),
    entry(basics, 'buttongroup', 'Button group', MoreCircleRegular, 'Botões juntos numa peça.'),
    entry(basics, 'link', 'Link', LinkRegular, 'Leva a outro lugar.'),
    entry(basics, 'heading', 'Heading', TextHeader1Regular, 'Títulos da página.'),
    entry(basics, 'text', 'Text', TextTRegular, 'Texto com a escala do sistema.'),
    entry(basics, 'truncate', 'Truncate', MoreHorizontalRegular, 'Corta texto longo.'),
    entry(basics, 'label', 'Label', TagRegular, 'Rótulo de metadado.'),
    entry(basics, 'labelgroup', 'Label group', TagMultipleRegular, 'Vários rótulos com excesso.'),
    entry(basics, 'issuelabel', 'Issue label', TextCaseTitleRegular, 'Etiqueta colorida de issue.'),
    entry(basics, 'token', 'Token', TagDismissRegular, 'Item escolhido e removível.'),
    entry(basics, 'counterlabel', 'Counter label', NumberCircle1Regular, 'Contagem ao lado de um nome.'),
    entry(basics, 'statelabel', 'State label', StatusRegular, 'Estado de issue ou pull request.'),
    entry(basics, 'topictag', 'Topic tag', NumberSymbolRegular, 'Assunto de um repositório.'),
    entry(basics, 'branchname', 'Branch name', BranchRegular, 'Referência do git.'),
    entry(basics, 'avatar', 'Avatar', PersonCircleRegular, 'Imagem de pessoa ou organização.'),
    entry(basics, 'avatarstack', 'Avatar stack', PeopleRegular, 'Várias pessoas num espaço curto.'),
    entry(basics, 'relativetime', 'Relative time', CalendarClockRegular, 'Datas que se atualizam.'),
    entry(basics, 'keybindinghint', 'Keybinding hint', KeyboardRegular, 'Mostra um atalho de teclado.'),
    entry(forms, 'formcontrol', 'Form control', FormNewRegular, 'Rótulo, campo, legenda e erro.'),
    entry(forms, 'textinput', 'Text input', TextboxRegular, 'Uma linha de texto.'),
    entry(forms, 'textarea', 'Textarea', TextboxAlignTopRegular, 'Várias linhas de texto.'),
    entry(forms, 'select', 'Select', TextboxSettingsRegular, 'Lista nativa de opções.'),
    entry(forms, 'selectpanel', 'Select panel', MultiselectLtrRegular, 'Escolha com busca num painel.'),
    entry(forms, 'autocomplete', 'Autocomplete', SearchRegular, 'Sugere enquanto se digita.'),
    entry(forms, 'checkbox', 'Checkbox', CheckboxCheckedRegular, 'Liga uma opção.'),
    entry(forms, 'checkboxgroup', 'Checkbox group', SelectAllOnRegular, 'Várias caixas juntas.'),
    entry(forms, 'radio', 'Radio', RadioButtonRegular, 'Uma entre poucas.'),
    entry(forms, 'radiogroup', 'Radio group', CheckboxPersonRegular, 'Rádios com rótulo e erro.'),
    entry(forms, 'toggleswitch', 'Toggle switch', ToggleLeftRegular, 'Liga e desliga na hora.'),
    entry(forms, 'segmentedcontrol', 'Segmented control', TabDesktopRegular, 'Troca de visão.'),
    entry(feedback, 'actionmenu', 'Action menu', MoreCircleRegular, 'Lista de ações num botão.'),
    entry(feedback, 'dialog', 'Dialog', WindowRegular, 'Decisão ou tarefa curta.'),
    entry(feedback, 'tooltip', 'Tooltip', ChatBubblesQuestionRegular, 'Dica ao passar o mouse.'),
  ],
}
