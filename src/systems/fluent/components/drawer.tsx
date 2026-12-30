import { Button, DrawerBody, DrawerHeader, DrawerHeaderTitle, InlineDrawer, OverlayDrawer, type DrawerProps, type InlineDrawerProps, type OverlayDrawerProps } from '@fluentui/react-components'
import { DismissRegular } from '@fluentui/react-icons'
import { useState } from 'react'
import { choice } from '../../controls'
import { example, jsx, line, propTable, str } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { useWindowMount } from '../useWindowMount'

function Content({ onClose }: { onClose: () => void }) {
  return (
    <>
      <DrawerHeader>
        <DrawerHeaderTitle action={<Button appearance="subtle" icon={<DismissRegular />} aria-label="Fechar" onClick={onClose} />}>
          Filtros
        </DrawerHeaderTitle>
      </DrawerHeader>
      <DrawerBody>
        <p>Status, data e cliente.</p>
      </DrawerBody>
    </>
  )
}

function Demo({ values }: { values: Values }) {
  const mount = useWindowMount()
  const [open, setOpen] = useState(false)
  const inline = values.type === 'inline'
  const position = values.position as DrawerProps['position']
  const size = values.size as DrawerProps['size']
  const button = <Button onClick={() => setOpen((o) => !o)}>{open ? 'Fechar' : 'Abrir'} painel</Button>

  if (!inline) {
    return (
      <>
        {button}
        <OverlayDrawer mountNode={mount} position={position} size={size} open={open} onOpenChange={(_, d) => setOpen(d.open)}>
          <Content onClose={() => setOpen(false)} />
        </OverlayDrawer>
      </>
    )
  }

  const bottom = position === 'bottom'
  const drawer = (
    <InlineDrawer position={position} size="small" open={open} separator style={bottom ? { height: 140 } : { maxWidth: '60%' }}>
      <Content onClose={() => setOpen(false)} />
    </InlineDrawer>
  )
  return (
    <div className="bounds" style={{ display: 'flex', flexDirection: bottom ? 'column' : 'row', width: 'min(480px, 100%)', height: 220, overflow: 'hidden' }}>
      {position === 'start' && drawer}
      <div style={{ flex: 1, display: 'grid', placeItems: 'center' }}>{button}</div>
      {position !== 'start' && drawer}
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('type', 'Tipo', 'overlay', [
      ['overlay', 'Sobreposto', 'Cobre parte da tela (OverlayDrawer).'],
      ['inline', 'Ao lado', 'Divide o espaço com o conteúdo (InlineDrawer).'],
    ], { prop: false }),
    choice('position', 'Lado', 'end', [['start', 'Início'], ['end', 'Fim'], ['bottom', 'Embaixo']]),
    choice('size', 'Tamanho', 'small', [['small', 'P'], ['medium', 'M'], ['large', 'G'], ['full', 'Tudo']], { hint: 'Vale para o sobreposto; abra pelo botão do resultado.' }),
  ],

  Preview: ({ values }) => <Demo key={String(values.type)} values={values} />,

  Usage: () => (
    <Usage
      intro={
        <>
          Um <b>painel lateral para conteúdo secundário</b>, como filtros ou detalhes. Informação curta pede{' '}
          <b>Popover</b>; uma confirmação, <b>Dialog</b>.
        </>
      }
      tips={[
        'Só um painel sobreposto por vez.',
        'Coloque o conteúdo dentro do DrawerBody, que cuida da rolagem.',
        'No rodapé, o botão principal fica à esquerda.',
        'Sempre ofereça um jeito visível de fechar.',
      ]}
    />
  ),

  code: (v) => {
    const tag = v.type === 'inline' ? 'InlineDrawer' : 'OverlayDrawer'
    const size = v.type === 'inline' ? 'small' : String(v.size)
    const [open, ...rest] = jsx(
      tag,
      [
        str('position', v.position, 'start'),
        str('size', size, 'small'),
        { text: 'open={open}' },
        v.type !== 'inline' && { text: 'onOpenChange={(_, data) => setOpen(data.open)}' },
      ],
      [
        line('<DrawerHeader>'),
        line('  <DrawerHeaderTitle>Filtros</DrawerHeaderTitle>'),
        line('</DrawerHeader>'),
        line('<DrawerBody>Status, data e cliente.</DrawerBody>'),
      ],
    )
    return example({
      imports: ['Button', 'DrawerBody', 'DrawerHeader', 'DrawerHeaderTitle', tag],
      extraImports: [{ text: "import { useState } from 'react'" }],
      setup: [line('const [open, setOpen] = useState(false)'), line('')],
      body: [line('<>'), line('  <Button onClick={() => setOpen(!open)}>Abrir painel</Button>'), ...[{ ...open, key: 'type' }, ...rest].map((l) => ({ ...l, text: `  ${l.text}` })), line('</>')],
    })
  },

  props: propTable<OverlayDrawerProps & InlineDrawerProps>()([
    { name: 'open', type: 'boolean', default: 'false', description: 'Aberto ou fechado.' },
    { name: 'position', type: "'start' | 'end' | 'bottom'", default: "'start'", description: 'Lado em que aparece.' },
    { name: 'size', type: "'small' | 'medium' | 'large' | 'full'", default: "'small'", description: 'Largura ou altura.' },
    { name: 'separator', type: 'boolean', default: 'false', description: 'Linha entre o painel e o conteúdo (ao lado).' },
    { name: 'modalType', type: "'modal' | 'non-modal' | 'alert'", default: "'modal'", description: 'Bloqueio da página (sobreposto).' },
    { name: 'onOpenChange', type: '(ev, data) => void', default: '—', description: 'Chamado ao fechar por fora ou Esc (sobreposto).' },
  ]),
}

export default doc
