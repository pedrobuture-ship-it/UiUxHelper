import { Button, TextInput, Theme } from '@carbon/react'
import type { ComponentProps } from 'react'
import { jsx, line, propTable, str } from '../../code'
import { choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const themes = ['white', 'g10', 'g90', 'g100']

const doc: ComponentDoc = {
  controls: [choice('theme', 'Tema', 'g90', themes)],
  Preview: ({ values }) => (
    <Theme theme={values.theme as ComponentProps<typeof Theme>['theme']} style={{ padding: 16, background: 'var(--cds-background)', color: 'var(--cds-text-primary)', textAlign: 'left' }}>
      <div className="stack" style={{ gap: 12, width: 260 }}>
        <span>Tema {String(values.theme)}</span>
        <TextInput id="theme-input" labelText="Nome" />
        <Button>Salvar</Button>
      </div>
    </Theme>
  ),
  Usage: () => <Usage intro="Aplica um dos quatro temas a um pedaço da tela: white e g10 (claros), g90 e g100 (escuros). Útil para um cabeçalho escuro numa tela clara." tips={['Dentro do tema, use os tokens; cores fixas não acompanham.']} />,
  code: (v) => example({ imports: ['Theme'], body: jsx('Theme', [str('theme', v.theme)], [line('<p>Conteúdo com o tema.</p>')]) }),
  props: propTable<ComponentProps<typeof Theme>>()([
    { name: 'theme', type: "'white' | 'g10' | 'g90' | 'g100'", default: '—', description: 'Tema aplicado.' },
    { name: 'as', type: 'ElementType', default: "'div'", description: 'Elemento renderizado.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Conteúdo.' },
    { name: 'className', type: 'string', default: '—', description: 'Classe CSS.' },
  ]),
}
export default doc
