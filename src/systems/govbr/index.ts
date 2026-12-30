import {
  CursorClickRegular, LineHorizontal1Regular, PersonCircleRegular, PersonRegular, SparkleRegular, SpinnerIosRegular, SquareRegular, TagRegular, TooltipQuoteRegular,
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
  categories: [basics],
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
  ],
}
