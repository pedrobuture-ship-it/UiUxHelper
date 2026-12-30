import {
  ArrowAutofitWidthRegular, ArrowDownloadRegular, ArrowUploadRegular, ButtonRegular, CheckboxCheckedRegular, ChevronDownRegular, ColumnTripleRegular, CursorClickRegular, DismissRegular, FlashRegular, FormRegular, GridRegular, GroupRegular, LinkSquareRegular, MoreHorizontalRegular, NavigationRegular, NumberSymbolRegular, OptionsRegular, PanelBottomRegular, RadioButtonRegular, SearchRegular, TextBoldRegular, TextBulletListSquareSearchRegular, TextBulletListTreeRegular, TextboxMoreRegular, TextboxRegular, ToggleLeftRegular, ToggleRightRegular,
} from '@fluentui/react-icons'
import type { ComponentEntry, DesignSystem } from '../types'
// A ordem das camadas do CSS da biblioteca precisa vir antes de qualquer componente.
import './layers.css'

const acoes = 'Ações'
const formularios = 'Formulários'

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
  categories: [acoes, formularios],
  loadFrame: () => import('./Frame'),
  components: [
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
  ],
}
