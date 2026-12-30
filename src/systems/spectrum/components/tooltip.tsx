import { ActionButton, Tooltip, TooltipTrigger } from '@react-spectrum/s2'
import Edit from '@react-spectrum/s2/icons/Edit'
import type { ComponentProps } from 'react'
import { jsx, line, num, propTable, str, text } from '../../code'
import { bool, choice, range, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type TooltipTriggerProps = ComponentProps<typeof TooltipTrigger>

function Demo({ v }: { v: Partial<Values> }) {
  return (
    <TooltipTrigger
      placement={(v.placement ?? 'top') as TooltipTriggerProps['placement']}
      delay={v.delay === undefined ? undefined : Number(v.delay)}
      isDisabled={v.isDisabled as boolean}
      trigger={(v.trigger || undefined) as 'focus' | undefined}
    >
      <ActionButton aria-label="Editar">
        <Edit />
      </ActionButton>
      <Tooltip>{String(v.label ?? 'Editar')}</Tooltip>
    </TooltipTrigger>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Texto', 'Editar', { prop: 'children' }),
    choice('placement', 'Posição', 'top', [['top', 'Acima'], ['bottom', 'Abaixo'], ['start', 'Antes'], ['end', 'Depois']]),
    range('delay', 'Espera (ms)', 1500, [0, 2000, 100], { hint: 'Depois da primeira dica, as vizinhas aparecem na hora.' }),
    choice('trigger', 'Aparece', '', [['', 'Ao passar e ao focar'], ['focus', 'Só no foco']]),
    bool('isDisabled', 'Desligada'),
  ],
  Preview: ({ values }) => <Demo v={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Tooltip é uma <b>dica curta</b> que aparece ao passar o mouse ou focar. Serve sobretudo para nomear botões só com ícone.
        </>
      }
      sections={[
        {
          title: 'O essencial fica à vista',
          good: { caption: 'Nome do ícone na dica.', node: <Demo v={{ delay: 0 }} /> },
          bad: { caption: 'Regra da senha escondida na dica: quem usa toque nunca vê.', node: <Demo v={{ delay: 0, label: 'A senha precisa de 8 caracteres, um número e um símbolo.' }} /> },
        },
      ]}
      tips={[
        'Uma ou duas frases curtas; frase completa leva ponto, nome de ferramenta não.',
        'Sem botões nem links dentro.',
        'O gatilho precisa ser focável; um botão desativado não mostra dica.',
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['ActionButton', 'Tooltip', 'TooltipTrigger'],
      icons: ['Edit'],
      body: jsx(
        'TooltipTrigger',
        [str('placement', v.placement, 'top'), num('delay', v.delay, 1500), str('trigger', v.trigger, ''), !!v.isDisabled && { key: 'isDisabled', text: 'isDisabled' }],
        [...jsx('ActionButton', [line('aria-label="Editar"')], [line('<Edit />')]), ...jsx('Tooltip', [], [text('label', v.label)])],
      ),
    }),
  props: propTable<TooltipTriggerProps>()([
    { name: 'placement', type: "'top' | 'bottom' | 'start' | 'end' | 'left' | 'right'", default: "'top'", description: 'Lado em que aparece.' },
    { name: 'delay', type: 'number', default: '1500', description: 'Espera antes da primeira dica, em ms.' },
    { name: 'trigger', type: "'focus'", default: 'passar e focar', description: 'Restringe ao foco do teclado.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desliga a dica.' },
    { name: 'onOpenChange', type: '(isOpen: boolean) => void', default: '—', description: 'Chamado ao mostrar ou esconder.' },
  ]),
}

export default doc
