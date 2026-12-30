import { Button, IconButton, PageHeader, StateLabel } from '@primer/react'
import { KebabHorizontalIcon } from '@primer/octicons-react'
import type { ComponentProps } from 'react'
import { jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type AreaProps = ComponentProps<typeof PageHeader.TitleArea>

const doc: ComponentDoc = {
  controls: [
    choice('size', 'Tamanho do título', 'medium', [['subtitle', 'Subtítulo'], ['medium', 'Médio'], ['large', 'Grande']], { prop: 'variant' }),
    bool('visual', 'Estado ao lado', true, { prop: false }),
    bool('actions', 'Ações', true, { prop: false }),
    bool('description', 'Descrição', true, { prop: false }),
    bool('hasBorder', 'Borda embaixo'),
  ],
  Preview: ({ values }) => (
    <div style={{ width: 'min(520px, 100%)' }}>
      <PageHeader hasBorder={values.hasBorder as boolean}>
        <PageHeader.TitleArea variant={values.size as AreaProps['variant']}>
          <PageHeader.Title>Corrige o menu no celular</PageHeader.Title>
          {values.visual ? <PageHeader.TrailingVisual><StateLabel status="pullOpened" size="small">Aberto</StateLabel></PageHeader.TrailingVisual> : null}
        </PageHeader.TitleArea>
        {values.actions ? (
          <PageHeader.Actions>
            <Button size="small">Editar</Button>
            <IconButton size="small" icon={KebabHorizontalIcon} aria-label="Mais ações" />
          </PageHeader.Actions>
        ) : null}
        {values.description ? <PageHeader.Description>ana quer mesclar 3 commits em main.</PageHeader.Description> : null}
      </PageHeader>
    </div>
  ),
  Usage: () => <Usage intro="O topo de uma página: título, estado, ações e navegação, que se reorganizam em telas pequenas." tips={['Um PageHeader por página.', 'Deixe visíveis só as ações principais; o resto vai para um menu.']} />,
  code: (v) =>
    example({
      imports: ['PageHeader', ...(v.visual ? ['StateLabel'] : []), ...(v.actions ? ['Button'] : [])],
      body: jsx('PageHeader', [v.hasBorder ? { key: 'hasBorder', text: 'hasBorder' } : false], [
        line(`<PageHeader.TitleArea${v.size !== 'medium' ? ` variant="${v.size}"` : ''}>`, 'size'),
        line('  <PageHeader.Title>Corrige o menu no celular</PageHeader.Title>'),
        ...(v.visual ? [line('  <PageHeader.TrailingVisual><StateLabel status="pullOpened">Aberto</StateLabel></PageHeader.TrailingVisual>', 'visual')] : []),
        line('</PageHeader.TitleArea>'),
        ...(v.actions ? [line('<PageHeader.Actions><Button>Editar</Button></PageHeader.Actions>', 'actions')] : []),
        ...(v.description ? [line('<PageHeader.Description>ana quer mesclar 3 commits.</PageHeader.Description>', 'description')] : []),
      ]),
    }),
  props: propTable<ComponentProps<typeof PageHeader> & AreaProps>()([
    { name: 'variant', type: "'subtitle' | 'medium' | 'large'", default: "'medium'", description: 'Tamanho do título (em TitleArea).' },
    { name: 'hasBorder', type: 'boolean', default: '—', description: 'Linha inferior.' },
    { name: 'as', type: 'elemento', default: "'div'", description: 'A tag gerada.' },
  ]),
}
export default doc
