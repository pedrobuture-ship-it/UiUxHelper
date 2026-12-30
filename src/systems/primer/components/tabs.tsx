import { Button } from '@primer/react'
import { Tabs, useTab, useTabList, useTabPanel } from '@primer/react/experimental'
import type { ComponentProps, ReactNode } from 'react'
import { jsx, line, propTable, str } from '../../code'
import { choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = ComponentProps<typeof Tabs>

// Tabs só cuida do estado e da acessibilidade: a aparência é de quem monta.
function List({ children }: { children: ReactNode }) {
  const { tabListProps } = useTabList<HTMLDivElement>({ 'aria-label': 'Forma de clonar' })
  return <div {...tabListProps} style={{ display: 'flex', gap: 4 }}>{children}</div>
}

function Item({ value }: { value: string }) {
  const { tabProps } = useTab<HTMLButtonElement>({ value })
  return <Button {...tabProps} size="small" variant={tabProps['aria-selected'] ? 'default' : 'invisible'}>{value}</Button>
}

function Panel({ value, children }: { value: string; children: ReactNode }) {
  const { tabPanelProps } = useTabPanel<HTMLDivElement>({ value })
  return <div {...tabPanelProps} style={{ padding: '12px 4px', fontFamily: 'var(--fontStack-monospace)' }}>{children}</div>
}

const doc: ComponentDoc = {
  controls: [choice('activation', 'Ativação pelo teclado', 'automatic', [['automatic', 'Ao focar'], ['manual', 'Com Enter']], { prop: 'activationMode' })],
  Preview: ({ values }) => (
    <Tabs defaultValue="HTTPS" activationMode={values.activation as Props['activationMode']}>
      <List>
        <Item value="HTTPS" />
        <Item value="SSH" />
      </List>
      <Panel value="HTTPS">https://exemplo.dev/repo.git</Panel>
      <Panel value="SSH">git@exemplo.dev:repo.git</Panel>
    </Tabs>
  ),
  Usage: () => <Usage intro="A base sem aparência para montar abas acessíveis: você desenha, ela cuida de estado, ids e teclado." tips={['Experimental: importe de @primer/react/experimental.', 'Prefira UnderlinePanels ou SegmentedControl quando o visual deles servir.']} />,
  code: (v) =>
    example({
      from: '@primer/react/experimental',
      imports: ['Tabs', 'useTab', 'useTabList', 'useTabPanel'],
      body: jsx('Tabs', [{ text: 'defaultValue="HTTPS"' }, str('activation', v.activation, 'automatic', 'activationMode')], [
        line('<List>'),
        line('  <Item value="HTTPS" />'),
        line('</List>'),
        line('<Panel value="HTTPS">https://exemplo.dev/repo.git</Panel>'),
      ]),
      extraImports: [
        "import type { ReactNode } from 'react'",
        '',
        'function List({ children }: { children: ReactNode }) {',
        "  const { tabListProps } = useTabList<HTMLDivElement>({ 'aria-label': 'Forma de clonar' })",
        '  return <div {...tabListProps}>{children}</div>',
        '}',
        '',
        'function Item({ value }: { value: string }) {',
        '  const { tabProps } = useTab<HTMLButtonElement>({ value })',
        '  return <button {...tabProps}>{value}</button>',
        '}',
        '',
        'function Panel({ value, children }: { value: string; children: ReactNode }) {',
        '  const { tabPanelProps } = useTabPanel<HTMLDivElement>({ value })',
        '  return <div {...tabPanelProps}>{children}</div>',
        '}',
      ].map((content) => line(content)),
    }),
  props: propTable<Props>()([
    { name: 'defaultValue', type: 'string', default: 'obrigatório*', description: 'Aba inicial (ou use value).' },
    { name: 'value', type: 'string', default: '—', description: 'Aba atual (controlado).' },
    { name: 'onValueChange', type: '({ value }) => void', default: '—', description: 'Ao trocar.' },
    { name: 'activationMode', type: "'automatic' | 'manual'", default: "'automatic'", description: 'Troca ao focar ou com Enter.' },
  ]),
}
export default doc
