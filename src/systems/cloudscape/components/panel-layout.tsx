import Box from '@cloudscape-design/components/box'
import PanelLayout, { type PanelLayoutProps } from '@cloudscape-design/components/panel-layout'
import { propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on } from '../kit'

function Demo({ values }: { values: Values }) {
  return (
    <div className="cs-wide" style={{ height: 220 }}>
      <PanelLayout
        resizable={values.resizable as boolean}
        scrollable={values.scrollable as boolean}
        panelPosition={values.panelPosition as PanelLayoutProps['panelPosition']}
        display={values.display as PanelLayoutProps['display']}
        defaultPanelSize={200}
        minPanelSize={140}
        maxPanelSize={360}
        i18nStrings={{ resizeHandleAriaLabel: 'Redimensionar painel' }}
        panelContent={
          <Box padding="s">
            <Box variant="h3">Filas</Box>
            {['pedidos', 'pagamentos', 'avisos', 'relatórios', 'auditoria', 'testes'].map((name) => (
              <Box key={name} padding={{ vertical: 'xxs' }}>
                {name}
              </Box>
            ))}
          </Box>
        }
        mainContent={<Box padding="s">Mensagens da fila escolhida.</Box>}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('resizable', 'Redimensionável', true),
    bool('scrollable', 'Rolagem em cada lado', true),
    choice('panelPosition', 'Lado do painel', 'side-start', [
      ['side-start', 'Início', 'Painel à esquerda.'],
      ['side-end', 'Fim', 'Painel à direita.'],
    ]),
    choice('display', 'Mostrar', 'all', [
      ['all', 'Os dois', 'Painel e conteúdo.'],
      ['panel-only', 'Só o painel', 'Para telas estreitas.'],
      ['main-only', 'Só o conteúdo', 'Painel escondido.'],
    ]),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Dois painéis <b>lado a lado</b> dentro de uma área, como uma lista e o conteúdo do item escolhido.
        </>
      }
      sections={[
        {
          title: 'Telas estreitas',
          good: { caption: 'Um painel de cada vez quando não cabem os dois.', node: <Demo values={{ display: 'main-only', panelPosition: 'side-start' }} /> },
          bad: { caption: 'Sem redimensionar nem rolar, o conteúdo some.', node: <Demo values={{ display: 'all', panelPosition: 'side-start', scrollable: false }} /> },
        },
      ]}
      tips={['Deixe redimensionar se a pessoa puder querer outra proporção.', 'Planeje a versão estreita, por exemplo com consultas de contêiner.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['PanelLayout'],
      body: [
        '<div style={{ height: 320 }}>',
        '  <PanelLayout',
        on('resizable', v.resizable, '    resizable'),
        on('scrollable', v.scrollable, '    scrollable'),
        on('panelPosition', v.panelPosition !== 'side-start', `    panelPosition="${v.panelPosition}"`),
        on('display', v.display !== 'all', `    display="${v.display}"`),
        '    defaultPanelSize={200}',
        "    i18nStrings={{ resizeHandleAriaLabel: 'Redimensionar painel' }}",
        '    panelContent={<div>Filas</div>}',
        '    mainContent={<div>Mensagens</div>}',
        '  />',
        '</div>',
      ],
    }),
  props: propTable<PanelLayoutProps>()([
    { name: 'panelContent', type: 'ReactNode', default: '—', description: 'Conteúdo do painel.' },
    { name: 'mainContent', type: 'ReactNode', default: '—', description: 'Conteúdo principal.' },
    { name: 'resizable', type: 'boolean', default: 'false', description: 'Divisória arrastável.' },
    { name: 'panelSize', type: 'number', default: '—', description: 'Largura controlada.' },
    { name: 'defaultPanelSize', type: 'number', default: '—', description: 'Largura inicial.' },
    { name: 'minPanelSize', type: 'number', default: '—', description: 'Mínimo.' },
    { name: 'maxPanelSize', type: 'number', default: '—', description: 'Máximo.' },
    { name: 'panelPosition', type: "'side-start' | 'side-end'", default: "'side-start'", description: 'Lado.' },
    { name: 'display', type: "'all' | 'panel-only' | 'main-only'", default: "'all'", description: 'O que aparece.' },
    { name: 'scrollable', type: 'boolean', default: 'false', description: 'Cada lado rola sozinho.' },
    { name: 'onPanelResize', type: '({ detail: { panelSize, totalSize } }) => void', default: '—', description: 'Mudança de largura.' },
  ]),
}

export default doc
