import { AddSquareRegular, ArrowSyncCircleRegular, ButtonRegular, ChevronDownRegular, CodeRegular, CopyRegular, IconsRegular, LinkRegular, MoreCircleRegular, RatioOneToOneRegular, SparkleRegular, SpinnerIosRegular, SquareHintRegular, TagRegular, TextBulletListRegular, TextHeader1Regular } from '@fluentui/react-icons'
import type { ComponentEntry, DesignSystem } from '../types'

const basics = 'Básicos'

const modules = import.meta.glob<Awaited<ReturnType<ComponentEntry['load']>>>('./components/*.tsx')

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
  categories: [basics],
  loadFrame: () => import('./Frame'),
  components: [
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
  ],
}
