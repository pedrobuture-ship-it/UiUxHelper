import {
  ButtonRegular,
  DividerShortRegular,
  IconsRegular,
  ImageRegular,
  InfoRegular,
  LinkRegular,
  NumberCircle1Regular,
  PeopleRegular,
  PersonCircleRegular,
  PersonRegular,
  SpinnerIosRegular,
  SquareHintRegular,
  TagRegular,
  DataBarHorizontalRegular,
  TextTRegular,
} from '@fluentui/react-icons'
import type { ComponentEntry, DesignSystem } from '../types'

const basics = 'Básicos'

// Cada módulo de components/ vira um arquivo separado, carregado ao abrir a janela.
const modules = import.meta.glob<Awaited<ReturnType<ComponentEntry['load']>>>('./components/*.tsx')

const entry = (
  category: string,
  id: string,
  name: string,
  icon: ComponentEntry['icon'],
  description: string,
): ComponentEntry => ({ category, id, name, icon, description, load: modules[`./components/${id}.tsx`] })

export const fluent: DesignSystem = {
  id: 'fluent',
  name: 'Fluent 2',
  vendor: 'Microsoft',
  docsUrl: 'https://fluent2.microsoft.design/components/web/react',
  categories: [basics],
  loadFrame: () => import('./Frame'),
  components: [
    entry(basics, 'avatar', 'Avatar', PersonCircleRegular, 'Representa uma pessoa, equipe ou empresa.'),
    entry(basics, 'avatargroup', 'Avatar group', PeopleRegular, 'Mostra vários avatares juntos.'),
    entry(basics, 'badge', 'Badge', NumberCircle1Regular, 'Indica um status ou uma descrição curta.'),
    entry(basics, 'button', 'Button', ButtonRegular, 'Dispara uma ação ou um evento.'),
    entry(basics, 'divider', 'Divider', DividerShortRegular, 'Separa grupos de conteúdo.'),
    entry(basics, 'icon', 'Icon', IconsRegular, 'Representa um conceito, objeto ou ação.'),
    entry(basics, 'image', 'Image', ImageRegular, 'Foto ou ilustração que reforça a mensagem.'),
    entry(basics, 'infolabel', 'Info label', InfoRegular, 'Rótulo com um botão de informação extra.'),
    entry(basics, 'label', 'Label', TagRegular, 'Dá nome a um campo ou grupo.'),
    entry(basics, 'link', 'Link', LinkRegular, 'Leva a outra página ou lugar.'),
    entry(basics, 'persona', 'Persona', PersonRegular, 'Uma pessoa com informações de contexto.'),
    entry(basics, 'progressbar', 'Progress bar', DataBarHorizontalRegular, 'Mostra o andamento de uma tarefa.'),
    entry(basics, 'skeleton', 'Skeleton', SquareHintRegular, 'Antecipa a estrutura do conteúdo que está carregando.'),
    entry(basics, 'spinner', 'Spinner', SpinnerIosRegular, 'Indica que algo está sendo processado.'),
    entry(basics, 'text', 'Text', TextTRegular, 'Texto com a tipografia do Fluent.'),
  ],
}
