import { Avatar, Header } from '@primer/react'
import { PackageIcon, BellIcon } from '@primer/octicons-react'
import type { ComponentProps } from 'react'
import { jsx, line, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'
import { people } from '../../media'

const doc: ComponentDoc = {
  controls: [bool('link', 'Links', true, { prop: false }), bool('avatar', 'Avatar', true, { prop: false })],
  Preview: ({ values }) => (
    <div style={{ width: 'min(520px, 100%)' }}>
      <Header>
        <Header.Item>
          <Header.Link href="#/primer/header">
            <PackageIcon size={24} />
            &nbsp;Depósito
          </Header.Link>
        </Header.Item>
        <Header.Item full>{values.link ? <Header.Link href="#/primer/header">Projetos</Header.Link> : null}</Header.Item>
        <Header.Item>
          <BellIcon />
        </Header.Item>
        {values.avatar ? (
          <Header.Item>
            <Avatar src={people[0].src} alt="Ana" size={24} />
          </Header.Item>
        ) : null}
      </Header>
    </div>
  ),
  Usage: () => <Usage intro="A barra do topo do site, com marca, atalhos globais e conta." tips={['Um item com full ocupa o espaço livre e empurra os demais.', 'Poucos itens: a navegação de cada área fica abaixo.']} />,
  code: (v) =>
    example({
      imports: ['Header', ...(v.avatar ? ['Avatar'] : [])],
      body: jsx('Header', [], [
        line('<Header.Item>'),
        line('  <Header.Link href="/">Depósito</Header.Link>'),
        line('</Header.Item>'),
        line('<Header.Item full>'),
        ...(v.link ? [line('  <Header.Link href="/projetos">Projetos</Header.Link>', 'link')] : []),
        line('</Header.Item>'),
        ...(v.avatar ? [line('<Header.Item>', 'avatar'), line('  <Avatar src="/avatares/ana.png" alt="Ana" />'), line('</Header.Item>')] : []),
      ]),
    }),
  props: propTable<ComponentProps<typeof Header.Item>>()([
    { name: 'full', type: 'boolean', default: '—', description: 'Ocupa o espaço restante (em Item).' },
  ]),
}
export default doc
