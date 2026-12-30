import Button from '@cloudscape-design/components/button'
import ExpandableSection from '@cloudscape-design/components/expandable-section'
import Icon from '@cloudscape-design/components/icon'
import IconProvider, { type IconProviderProps } from '@cloudscape-design/components/icon-provider'
import SpaceBetween from '@cloudscape-design/components/space-between'
import { propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on } from '../kit'

const shape = (d: string) => (
  <svg viewBox="0 0 16 16" focusable="false" aria-hidden="true">
    <path d={d} fill="none" stroke="currentColor" strokeWidth="2" />
  </svg>
)

function Demo({ values }: { values: Values }) {
  return (
    <div className="cs-field">
      <IconProvider
        icons={values.icons ? { settings: shape('M8 2 14 8 8 14 2 8Z'), refresh: shape('M13 8a5 5 0 1 1-5-5') } : null}
        componentIcons={values.toggle ? { 'expandable-section': { expandToggle: ({ expanded }) => shape(expanded ? 'M3 8h10' : 'M3 8h10M8 3v10') } } : null}
      >
        <SpaceBetween size="s">
          <SpaceBetween direction="horizontal" size="xs">
            <Button iconName="settings">Configurar</Button>
            <Button iconName="refresh">Atualizar</Button>
            <Icon name="settings" />
          </SpaceBetween>
          <ExpandableSection headerText="Opções avançadas">Conteúdo recolhido.</ExpandableSection>
        </SpaceBetween>
      </IconProvider>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('icons', 'Trocar ícones', true, { prop: 'icons' }),
    bool('toggle', 'Trocar o sinal de abrir', false, { prop: 'componentIcons' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Troca os <b>ícones embutidos</b> por outros em tudo o que estiver dentro dele, para seguir a identidade do seu
          produto.
        </>
      }
      sections={[
        {
          title: 'Sentido',
          good: { caption: 'O desenho novo mantém o sentido do original.', node: <Demo values={{}} /> },
          bad: {
            caption: 'Trocar "configurar" por uma lixeira engana.',
            node: (
              <IconProvider icons={{ settings: shape('M3 5h10M6 5V3h4v2M5 5v9h6V5') }}>
                <Button iconName="settings">Configurar</Button>
              </IconProvider>
            ),
          },
        },
      ]}
      tips={['Mantenha os desenhos acima de 12 px e traços de pelo menos 1 px.', 'Traços de meio ou um pixel inteiro ficam nítidos.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['IconProvider', 'Button', 'ExpandableSection'],
      body: [
        '<IconProvider',
        on('icons', v.icons, "  icons={{ settings: <svg viewBox=\"0 0 16 16\" focusable=\"false\"><path d=\"M8 2 14 8 8 14 2 8Z\" /></svg> }}"),
        on('toggle', v.toggle, "  componentIcons={{ 'expandable-section': { expandToggle: ({ expanded }) => <span>{expanded ? '−' : '+'}</span> } }}"),
        '>',
        '  <Button iconName="settings">Configurar</Button>',
        '  <ExpandableSection headerText="Opções avançadas">Conteúdo.</ExpandableSection>',
        '</IconProvider>',
      ],
    }),
  props: propTable<IconProviderProps>()([
    { name: 'icons', type: '{ [nome]: ReactNode }', default: '—', description: 'Ícones substitutos, por nome.' },
    { name: 'componentIcons', type: "{ table; 'tree-view'; 'expandable-section' }", default: '—', description: 'Sinais próprios de componentes.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Onde a troca vale.' },
  ]),
}

export default doc
