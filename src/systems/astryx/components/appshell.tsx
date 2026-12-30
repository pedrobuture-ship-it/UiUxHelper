import { useState } from 'react'
import { AppShell, type AppShellProps } from '@astryxdesign/core/AppShell'
import { Banner } from '@astryxdesign/core/Banner'
import { SideNav, SideNavItem, SideNavSection } from '@astryxdesign/core/SideNav'
import { TopNav, TopNavHeading } from '@astryxdesign/core/TopNav'
import { flag, jsx, line, num, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { NoNavigation } from '../demo'
import { example } from '../kit'

function Demo({ values }: { values: Values }) {
  const [page, setPage] = useState('Início')
  return (
    <NoNavigation className="ax-box">
      <div style={{ height: 300 }}>
        <AppShell
          height="fill"
          variant={values.variant as AppShellProps['variant']}
          contentPadding={Number(values.contentPadding) as 4}
          mobileNav={false}
          banner={values.banner ? <Banner container="section" status="info" title="Manutenção no domingo." /> : undefined}
          topNav={values.topNav ? <TopNav label="Topo" heading={<TopNavHeading heading="Painel" />} /> : undefined}
          sideNav={
            values.sideNav ? (
              <SideNav>
                <SideNavSection title="Menu" isHeaderHidden>
                  {['Início', 'Pedidos', 'Clientes'].map((p) => (
                    <SideNavItem key={p} label={p} isSelected={page === p} onClick={() => setPage(p)} />
                  ))}
                </SideNavSection>
              </SideNav>
            ) : undefined
          }
        >
          <div className="ax-demo" style={{ height: 120 }}>
            {page}
          </div>
        </AppShell>
      </div>
    </NoNavigation>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('variant', 'Fundo da navegação', 'elevated', [['elevated', 'Elevado'], ['wash', 'Lavado'], ['surface', 'Superfície'], ['section', 'Com linhas']]),
    choice('contentPadding', 'Espaço do conteúdo', '4', [['0', '0'], ['2', '2'], ['4', '4'], ['6', '6']]),
    bool('topNav', 'Barra do topo', true),
    bool('sideNav', 'Barra lateral', true),
    bool('banner', 'Aviso geral'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>AppShell é a <b>moldura da aplicação</b>: barra do topo, lateral, avisos e o conteúdo principal, com atalho para pular a navegação.</>}
      sections={[
        {
          title: 'Uma só moldura',
          good: { caption: 'É a camada de fora; dentro das páginas, use Layout.', node: <div>AppShell › página › Layout</div> },
          bad: { caption: 'Molduras aninhadas criam dois conteúdos principais.', node: <div>AppShell › AppShell</div> },
        },
      ]}
      tips={['contentPadding 4 para formulários, 0 para tabelas e painéis.', 'Não crie outro <main> nem outro link de pular: já existem.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['AppShell', ...(v.topNav ? ['TopNav', 'TopNavHeading'] : []), ...(v.sideNav ? ['SideNav', 'SideNavItem', 'SideNavSection'] : []), ...(v.banner ? ['Banner'] : [])],
      body: jsx(
        'AppShell',
        [
          str('variant', v.variant, 'elevated'),
          num('contentPadding', v.contentPadding, 0),
          flag('banner', v.banner, 'banner={<Banner container="section" status="info" title="Manutenção no domingo." />}'),
          flag('topNav', v.topNav, 'topNav={<TopNav label="Topo" heading={<TopNavHeading heading="Painel" />} />}'),
          flag('sideNav', v.sideNav, 'sideNav={<SideNav><SideNavSection title="Menu" isHeaderHidden><SideNavItem label="Início" isSelected /></SideNavSection></SideNav>}'),
        ],
        [line('Conteúdo da página')],
      ),
    }),
  props: propTable<AppShellProps>()([
    { name: 'children', type: 'ReactNode', default: '—', description: 'Conteúdo principal.' },
    { name: 'topNav', type: 'ReactNode', default: '—', description: 'Barra do topo.' },
    { name: 'sideNav', type: 'ReactNode', default: '—', description: 'Barra lateral.' },
    { name: 'banner', type: 'ReactNode', default: '—', description: 'Aviso acima de tudo.' },
    { name: 'mobileNav', type: 'false | config | ReactNode', default: 'automático', description: 'Gaveta em telas estreitas.' },
    { name: 'height', type: "'fill' | 'auto'", default: "'fill'", description: 'Ocupa a tela ou cresce com o conteúdo.' },
    { name: 'variant', type: "'elevated' | 'wash' | 'surface' | 'section'", default: "'elevated'", description: 'Contraste da navegação.' },
    { name: 'contentPadding', type: '0 | 0.5 | … | 10', default: '0', description: 'Espaço do conteúdo.' },
  ]),
}

export default doc
