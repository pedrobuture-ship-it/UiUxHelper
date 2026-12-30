import { useState } from 'react'
import { Avatar, Button, Masthead, MastheadBrand, MastheadContent, MastheadLogo, MastheadMain, MastheadToggle, PageToggleButton, Toolbar, ToolbarContent, ToolbarGroup, ToolbarItem, type MastheadProps } from '@patternfly/react-core'
import { BellIcon, CogIcon, QuestionCircleIcon } from '@patternfly/react-icons'
import { jsx, line, propTable } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { face } from '../../media'
import { NoNavigation } from '../demo'
import { attr, example, icons, lines } from '../kit'

function Demo({ values }: { values: Values }) {
  const [open, setOpen] = useState(true)
  return (
    <NoNavigation className="ptf-full ptf-scroll">
      <Masthead display={{ default: values.display as 'inline' | 'stack' }} inset={{ default: values.inset as 'insetMd' }}>
        <MastheadMain>
          {!!values.toggle && (
            <MastheadToggle>
              <PageToggleButton isHamburgerButton isSidebarOpen={open} onSidebarToggle={() => setOpen(!open)} aria-label="Abrir ou fechar o menu" />
            </MastheadToggle>
          )}
          <MastheadBrand>
            <MastheadLogo href="#inicio">
              <b>{String(values.name)}</b>
            </MastheadLogo>
          </MastheadBrand>
        </MastheadMain>
        {!!values.utilities && (
          <MastheadContent>
            <Toolbar isFullHeight isStatic>
              <ToolbarContent>
                <ToolbarGroup variant="action-group-plain" align={{ default: 'alignEnd' }}>
                  <ToolbarItem>
                    <Button variant="plain" aria-label="Notificações" icon={<BellIcon />} />
                  </ToolbarItem>
                  {!values.compact && (
                    <>
                      <ToolbarItem>
                        <Button variant="plain" aria-label="Configurações" icon={<CogIcon />} />
                      </ToolbarItem>
                      <ToolbarItem>
                        <Button variant="plain" aria-label="Ajuda" icon={<QuestionCircleIcon />} />
                      </ToolbarItem>
                    </>
                  )}
                </ToolbarGroup>
                <ToolbarItem>
                  <Avatar src={face('#0066cc', 'MS')} alt="Marina Souza" size="sm" />
                </ToolbarItem>
              </ToolbarContent>
            </Toolbar>
          </MastheadContent>
        )}
      </Masthead>
    </NoNavigation>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('name', 'Nome do produto', 'Meu aplicativo'),
    choice('display', 'Disposição', 'inline', [['inline', 'Numa linha'], ['stack', 'Empilhada']], { prop: 'display' }),
    choice('inset', 'Recuo lateral', 'insetMd', [['insetNone', 'Nenhum'], ['insetMd', 'Médio'], ['inset2xl', 'Grande']], { prop: 'inset' }),
    bool('toggle', 'Botão do menu', true),
    bool('utilities', 'Itens utilitários', true),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          A faixa do topo, igual em todas as telas: <b>nome do produto</b>, botão do menu lateral e, à direita, o que vale para o aplicativo inteiro.
        </>
      }
      sections={[
        {
          title: 'O que vai nela',
          good: { caption: 'Só o que é global: notificações, configurações, ajuda e o menu da pessoa, este sempre por último.', node: <Demo values={{ name: 'App', display: 'inline', inset: 'insetMd', utilities: true, compact: true }} /> },
          bad: {
            caption: 'Ações de uma tela específica vão na própria tela, não na faixa global.',
            node: (
              <NoNavigation className="ptf-full">
                <Masthead>
                  <MastheadMain>
                    <MastheadBrand>
                      <MastheadLogo href="#inicio">
                        <b>App</b>
                      </MastheadLogo>
                    </MastheadBrand>
                  </MastheadMain>
                  <MastheadContent>
                    <Button variant="danger" size="sm">Excluir</Button>
                  </MastheadContent>
                </Masthead>
              </NoNavigation>
            ),
          },
        },
      ]}
      tips={['O botão do menu só existe quando há navegação lateral.', 'O nome do produto costuma levar à página inicial.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Masthead', 'MastheadMain', 'MastheadBrand', 'MastheadLogo', ...(v.toggle ? ['MastheadToggle', 'PageToggleButton'] : []), ...(v.utilities ? ['MastheadContent', 'Button'] : [])],
      extraImports: [icons(!!v.utilities && 'BellIcon', !!v.utilities && 'QuestionCircleIcon')],
      body: jsx(
        'Masthead',
        [
          v.display !== 'inline' && line(`display={{ default: '${v.display}' }}`, 'display'),
          v.inset !== 'insetMd' && line(`inset={{ default: '${v.inset}' }}`, 'inset'),
        ],
        lines(
          '<MastheadMain>',
          !!v.toggle && ['  <MastheadToggle>', 'toggle'],
          !!v.toggle && '    <PageToggleButton isHamburgerButton aria-label="Abrir ou fechar o menu" />',
          !!v.toggle && '  </MastheadToggle>',
          '  <MastheadBrand>',
          [`    <MastheadLogo href="/" aria-label=${attr(v.name)}>`, 'name'],
          [`      <b>{${JSON.stringify(String(v.name))}}</b>`, 'name'],
          '    </MastheadLogo>',
          '  </MastheadBrand>',
          '</MastheadMain>',
          !!v.utilities && ['<MastheadContent>', 'utilities'],
          !!v.utilities && '  <Button variant="plain" aria-label="Notificações" icon={<BellIcon />} />',
          !!v.utilities && '  <Button variant="plain" aria-label="Ajuda" icon={<QuestionCircleIcon />} />',
          !!v.utilities && '</MastheadContent>',
        ),
      ),
    }),
  props: propTable<MastheadProps>()([
    { name: 'display', type: "{ default?: 'inline' | 'stack', md?, lg?… }", default: '—', description: 'Numa linha ou empilhada, por largura de tela.' },
    { name: 'inset', type: "{ default?: 'insetNone' … 'inset2xl' }", default: '—', description: 'Recuo lateral, por largura de tela.' },
    { name: 'variant', type: "'default' | 'docked'", default: "'default'", description: 'docked é usada com a navegação ancorada na lateral.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'MastheadMain e MastheadContent.' },
  ]),
}

export default doc
