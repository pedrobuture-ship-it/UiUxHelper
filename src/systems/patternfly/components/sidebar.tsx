import { Sidebar, SidebarContent, SidebarPanel, type SidebarProps } from '@patternfly/react-core'
import { propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { Block } from '../demo'
import { example, lines } from '../kit'

function Demo({ values }: { values: Values }) {
  return (
    <div className="ptf-full">
      <Sidebar
        key={JSON.stringify(values)}
        orientation={values.orientation as SidebarProps['orientation']}
        isPanelRight={values.isPanelRight as boolean}
        hasGutter={values.hasGutter as boolean}
        hasBorder={values.hasBorder as boolean}
      >
        <SidebarPanel width={{ default: (values.width ?? 'default') as 'width_25' }}>
          <Block style={{ minHeight: 90 }}>Painel</Block>
        </SidebarPanel>
        <SidebarContent>
          <Block style={{ minHeight: 160 }}>Conteúdo</Block>
        </SidebarContent>
      </Sidebar>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('orientation', 'Arranjo', 'split', [['split', 'Lado a lado'], ['stack', 'Empilhado']], { prop: 'orientation' }),
    choice('width', 'Largura do painel', 'default', [['default', 'Padrão'], ['width_25', '25%'], ['width_33', '33%'], ['width_50', '50%']], { prop: 'width' }),
    bool('isPanelRight', 'Painel à direita', false, { prop: 'isPanelRight' }),
    bool('hasGutter', 'Espaço entre eles', true, { prop: 'hasGutter' }),
    bool('hasBorder', 'Linha divisória', false, { prop: 'hasBorder' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Divide uma área em <b>painel lateral e conteúdo</b>, como filtros ao lado de um catálogo. Não é a navegação do aplicativo.
        </>
      }
      sections={[
        {
          title: 'Proporção',
          good: { caption: 'O painel é apoio: ocupa a menor parte.', node: <Demo values={{ orientation: 'split', width: 'width_33', hasGutter: true }} /> },
          bad: { caption: 'Metade para o apoio espreme o que importa.', node: <Demo values={{ orientation: 'split', width: 'width_50', hasGutter: true }} /> },
        },
      ]}
      tips={['O menu principal é PageSidebar com Nav, dentro de Page.', 'Em telas estreitas, deixe empilhar.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Sidebar', 'SidebarPanel', 'SidebarContent'],
      body: lines(
        ['<Sidebar', 'orientation'],
        [`  orientation="${v.orientation}"`, 'orientation'],
        !!v.isPanelRight && ['  isPanelRight', 'isPanelRight'],
        !!v.hasGutter && ['  hasGutter', 'hasGutter'],
        !!v.hasBorder && ['  hasBorder', 'hasBorder'],
        '>',
        v.width !== 'default' ? [`  <SidebarPanel width={{ default: '${v.width}' }}>Painel</SidebarPanel>`, 'width'] : '  <SidebarPanel>Painel</SidebarPanel>',
        '  <SidebarContent>Conteúdo</SidebarContent>',
        '</Sidebar>',
      ),
    }),
  props: propTable<SidebarProps>()([
    { name: 'orientation', type: "'split' | 'stack'", default: "'stack' e lado a lado em telas médias", description: 'Arranjo.' },
    { name: 'isPanelRight', type: 'boolean', default: 'false', description: 'Painel à direita.' },
    { name: 'hasGutter', type: 'boolean', default: 'false', description: 'Espaço entre painel e conteúdo.' },
    { name: 'hasBorder', type: 'boolean', default: 'false', description: 'Linha divisória.' },
    { name: 'hasNoBackground', type: 'boolean', default: 'false', description: 'Sem cor de fundo.' },
  ]),
}

export default doc
