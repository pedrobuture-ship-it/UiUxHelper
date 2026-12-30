import BreadcrumbGroup from '@cloudscape-design/components/breadcrumb-group'
import Container from '@cloudscape-design/components/container'
import Header from '@cloudscape-design/components/header'
import HelpPanel from '@cloudscape-design/components/help-panel'
import SideNavigation from '@cloudscape-design/components/side-navigation'
import * as t from '@cloudscape-design/design-tokens'
import type { ReactNode } from 'react'
import { NoNavigation } from './demo'

/** Peças repetidas nas demonstrações dos dois App layout. */
export const navigation = (
  <SideNavigation
    header={{ text: 'Filas', href: '#' }}
    activeHref="#/filas"
    items={[
      { type: 'link', text: 'Visão geral', href: '#/visao' },
      { type: 'link', text: 'Filas', href: '#/filas' },
      { type: 'link', text: 'Registros', href: '#/registros' },
    ]}
  />
)

export const breadcrumbs = (
  <BreadcrumbGroup
    items={[
      { text: 'Início', href: '#' },
      { text: 'Filas', href: '#' },
    ]}
  />
)

export const help = (
  <HelpPanel header={<h2>Filas</h2>}>
    <p>Uma fila guarda mensagens até que sejam processadas.</p>
  </HelpPanel>
)

export const content = (
  <Container header={<Header variant="h2">pedidos</Header>}>42 mensagens aguardando processamento.</Container>
)

/** O App layout é a página inteira: aqui ele vive numa caixa com rolagem própria. */
export function Screen({ children, height = 440 }: { children: ReactNode; height?: number }) {
  return (
    <NoNavigation className="cs-full cs-screen" style={{ height }}>
      {children}
    </NoNavigation>
  )
}

/**
 * Esquema de uma tela, para o "Quando usar": o Cloudscape só admite um App layout por página, então os
 * pares de exemplo são desenhados com caixas.
 */
export function Wireframe({ bar, side, main }: { bar?: string[]; side?: string; main: string }) {
  const box = { border: `1px solid ${t.colorBorderDividerDefault}`, borderRadius: t.borderRadiusInput, padding: 8, background: t.colorBackgroundContainerContent }
  return (
    <div className="cs-full" style={{ display: 'grid', gap: 6, fontSize: t.fontSizeBodyS }}>
      {bar && (
        <div style={{ ...box, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          {bar.map((part) => (
            <span key={part}>{part}</span>
          ))}
        </div>
      )}
      <div style={{ display: 'flex', gap: 6, minHeight: 96 }}>
        {side && <div style={{ ...box, width: '30%' }}>{side}</div>}
        <div style={{ ...box, flex: 1 }}>{main}</div>
      </div>
    </div>
  )
}
