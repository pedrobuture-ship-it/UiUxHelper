import { Button, IconButton, Tooltip } from '@primer/react'
import { BellIcon } from '@primer/octicons-react'
import type { ComponentProps } from 'react'
import { jsx, line, propTable, str } from '../../code'
import { choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = ComponentProps<typeof Tooltip>

const doc: ComponentDoc = {
  controls: [
    txt('text', 'Texto', 'Avisa quando houver respostas'),
    choice('direction', 'Direção', 's', [['n', 'Acima'], ['s', 'Abaixo'], ['w', 'Esquerda'], ['e', 'Direita'], ['ne'], ['nw'], ['se'], ['sw']]),
    choice('type', 'Papel', 'description', [['description', 'Descreve', 'Complementa um controle que já tem nome.'], ['label', 'Nomeia', 'É o nome do controle.']]),
    choice('delay', 'Demora', 'short', [['short', 'Curta'], ['medium', 'Média'], ['long', 'Longa']]),
  ],
  Preview: ({ values }) => (
    <Tooltip text={String(values.text)} direction={values.direction as Props['direction']} type={values.type as Props['type']} delay={values.delay as Props['delay']}>
      <Button leadingVisual={BellIcon}>Passe o mouse</Button>
    </Tooltip>
  ),
  Usage: () => (
    <Usage
      intro="Texto curto que aparece ao passar o mouse ou focar pelo teclado. Só em elementos interativos."
      sections={[
        {
          title: 'Botão de ícone',
          good: { caption: 'IconButton já traz a dica a partir do aria-label.', node: <IconButton icon={BellIcon} aria-label="Avisos" /> },
          bad: { caption: 'Informação essencial escondida numa dica não aparece no toque.', node: <Button>Excluir (sem volta)</Button> },
        },
      ]}
      tips={['Sem links ou botões dentro da dica.', 'Não repita o texto que já está visível.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'Tooltip'],
      body: jsx('Tooltip', [str('text', v.text), str('direction', v.direction, 's'), str('type', v.type, 'description'), str('delay', v.delay, 'short')], [line('<Button>Passe o mouse</Button>')]),
    }),
  props: propTable<Props>()([
    { name: 'text', type: 'string', default: 'obrigatório', description: 'O texto.' },
    { name: 'direction', type: "'n' | 'ne' | 'e' | 'se' | 's' | 'sw' | 'w' | 'nw'", default: "'s'", description: 'Onde aparece.' },
    { name: 'type', type: "'description' | 'label'", default: "'description'", description: 'Se descreve ou nomeia.' },
    { name: 'delay', type: "'short' | 'medium' | 'long'", default: "'short'", description: 'Espera antes de abrir.' },
    { name: 'keybindingHint', type: 'string | string[]', default: '—', description: 'Atalho mostrado junto.' },
  ]),
}
export default doc
