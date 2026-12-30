import { Provider, SideNav, SideNavItem, SideNavItemContent, SideNavItemLink, SideNavPanel, Text } from '@react-spectrum/s2'
import { style } from '@react-spectrum/s2/style' with { type: 'macro' }
import File from '@react-spectrum/s2/icons/File'
import Home from '@react-spectrum/s2/icons/Home'
import UserGroup from '@react-spectrum/s2/icons/UserGroup'
import type { ComponentProps } from 'react'
import { useState } from 'react'
import { jsx, line, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, useStateImport } from '../kit'

type Props = ComponentProps<typeof SideNavPanel>

const pages = [
  ['/inicio', 'Início', 'Home', Home],
  ['/arquivos', 'Arquivos', 'File', File],
  ['/equipe', 'Equipe', 'UserGroup', UserGroup],
] as const

function Demo({ isCollapsed, onCollapsedChange }: { isCollapsed?: boolean; onCollapsedChange?: (value: boolean) => void }) {
  const [route, setRoute] = useState('/inicio')
  const [collapsed, setCollapsed] = useState(!!isCollapsed)
  return (
    <Provider router={{ navigate: setRoute }}>
      <div style={{ display: 'flex', height: 280, textAlign: 'left' }}>
        <SideNavPanel
          aria-label="Navegação do aplicativo"
          isCollapsed={collapsed}
          onCollapsedChange={(value) => {
            setCollapsed(value)
            onCollapsedChange?.(value)
          }}
          styles={style({ width: 208 })}
        >
          <SideNav aria-label="Seções" selectedRoute={route} styles={style({ width: 'full' })}>
            {pages.map(([href, label, , Icon]) => (
              <SideNavItem key={href} id={href} href={href} textValue={label}>
                <SideNavItemContent>
                  <SideNavItemLink>
                    <Icon />
                    <Text>{label}</Text>
                  </SideNavItemLink>
                </SideNavItemContent>
              </SideNavItem>
            ))}
          </SideNav>
        </SideNavPanel>
      </div>
    </Provider>
  )
}

const doc: ComponentDoc = {
  controls: [bool('isCollapsed', 'Recolhida', false, { hint: 'Também pelo botão no rodapé da lateral.' })],
  Preview: ({ values }) => (
    <div className="sp-narrow">
      <Demo key={String(values.isCollapsed)} isCollapsed={values.isCollapsed as boolean} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          SideNavPanel envolve o <b>SideNav</b> numa lateral que <b>recolhe para uma faixa de ícones</b>, liberando espaço para o conteúdo.
        </>
      }
      sections={[
        {
          title: 'Ícones em todos os itens',
          good: { caption: 'Recolhida, cada item continua reconhecível.', node: <Demo isCollapsed /> },
          bad: {
            caption: 'Sem ícone, o item some quando a lateral recolhe.',
            node: (
              <div style={{ display: 'flex', height: 200 }}>
                <SideNavPanel aria-label="Sem ícones" defaultCollapsed styles={style({ width: 208 })}>
                  <SideNav aria-label="Seções" styles={style({ width: 'full' })}>
                    <SideNavItem textValue="Relatórios">
                      <SideNavItemContent>Relatórios</SideNavItemContent>
                    </SideNavItem>
                  </SideNav>
                </SideNavPanel>
              </div>
            ),
          },
        },
      ]}
      tips={['A largura aberta vem de styles; o botão de recolher já vem no rodapé.', 'Guarde a escolha da pessoa com isCollapsed e onCollapsedChange.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Provider', 'SideNav', 'SideNavItem', 'SideNavItemContent', 'SideNavItemLink', 'SideNavPanel', 'Text'],
      icons: pages.map((p) => p[2]),
      extraImports: [useStateImport],
      setup: [line("const [route, setRoute] = useState('/inicio')")],
      body: jsx(
        'Provider',
        [line('router={{ navigate: setRoute }}')],
        jsx(
          'SideNavPanel',
          [line('aria-label="Navegação do aplicativo"'), !!v.isCollapsed && { key: 'isCollapsed', text: 'defaultCollapsed' }, line('styles={style({ width: 208 })}')],
          jsx(
            'SideNav',
            [line('aria-label="Seções"'), line('selectedRoute={route}'), line("styles={style({ width: 'full' })}")],
            pages.flatMap(([href, label, icon]) =>
              jsx(
                'SideNavItem',
                [line(`id="${href}"`), line(`href="${href}"`), line(`textValue="${label}"`)],
                jsx('SideNavItemContent', [], jsx('SideNavItemLink', [], [line(`<${icon} />`), line(`<Text>${label}</Text>`)])),
              ),
            ),
          ),
        ),
      ),
    }),
  props: propTable<Props>()([
    { name: 'isCollapsed', type: 'boolean', default: '—', description: 'Recolhida (controlado).' },
    { name: 'defaultCollapsed', type: 'boolean', default: 'false', description: 'Começa recolhida.' },
    { name: 'onCollapsedChange', type: '(isCollapsed: boolean) => void', default: '—', description: 'Chamado ao abrir ou recolher.' },
    { name: 'aria-label', type: 'string', default: '—', description: 'Nome da região.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'O SideNav e o que mais fizer parte da lateral.' },
  ]),
}

export default doc
