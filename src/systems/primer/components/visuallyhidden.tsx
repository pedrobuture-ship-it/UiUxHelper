import { Button, VisuallyHidden } from '@primer/react'
import type { ComponentProps } from 'react'
import { line, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [bool('reveal', 'Revelar o texto escondido', false, { prop: false })],
  Preview: ({ values }) => (
    <Button>
      Baixar
      {values.reveal ? <span style={{ color: 'var(--fgColor-accent)' }}> relatório de dezembro</span> : <VisuallyHidden> relatório de dezembro</VisuallyHidden>}
    </Button>
  ),
  Usage: () => <Usage intro="Texto que some da tela mas continua lido por leitores de tela, para dar contexto que o visual já mostra de outro jeito." tips={['Não use para esconder conteúdo de todo mundo: para isso, não renderize.', 'Útil em botões e links repetidos, como vários "Editar".']} />,
  code: (v) =>
    example({
      imports: ['Button', 'VisuallyHidden'],
      body: [
        line('<Button>'),
        line('  Baixar'),
        line(v.reveal ? '  <span> relatório de dezembro</span>' : '  <VisuallyHidden> relatório de dezembro</VisuallyHidden>', 'reveal'),
        line('</Button>'),
      ],
    }),
  props: propTable<ComponentProps<typeof VisuallyHidden>>()([{ name: 'children', type: 'ReactNode', default: '—', description: 'O texto escondido.' }]),
}
export default doc
