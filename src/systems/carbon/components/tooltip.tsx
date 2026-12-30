import { Button, DefinitionTooltip, Tooltip } from '@carbon/react'
import type { ComponentProps } from 'react'
import { flag, jsx, line, num, propTable, str } from '../../code'
import { bool, choice, range, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = ComponentProps<typeof Tooltip>

const doc: ComponentDoc = {
  controls: [
    choice('variant', 'Variante', 'plain', [['plain', 'Dica'], ['definition', 'Definição', 'Explica um termo sublinhado.']], { prop: false }),
    txt('label', 'Texto da dica', 'Envia uma cópia para o seu e-mail'),
    choice('align', 'Posição', 'top', [['top', 'Acima'], ['bottom', 'Abaixo'], ['left', 'Esquerda'], ['right', 'Direita']]),
    range('enterDelayMs', 'Demora para abrir (ms)', 100, [0, 1000, 100]),
    bool('defaultOpen', 'Começa aberta'),
  ],
  Preview: ({ values }) =>
    values.variant === 'definition' ? (
      <p>
        O <DefinitionTooltip definition={String(values.label)} align={values.align as Props['align']} autoAlign>SLA</DefinitionTooltip> vale em dias úteis.
      </p>
    ) : (
      <Tooltip key={`${values.defaultOpen}`} label={String(values.label)} align={values.align as Props['align']} autoAlign enterDelayMs={Number(values.enterDelayMs)} defaultOpen={values.defaultOpen as boolean}>
        <Button kind="tertiary">Passe o mouse</Button>
      </Tooltip>
    ),
  Usage: () => <Usage intro="Texto curto que aparece ao passar o mouse ou focar pelo teclado." tips={['Nada essencial dentro da dica: no toque ela não aparece fácil.', 'Sem links ou botões; para isso, Toggletip.']} />,
  code: (v) =>
    v.variant === 'definition'
      ? example({ imports: ['DefinitionTooltip'], body: jsx('DefinitionTooltip', [str('definition', v.label, undefined, 'definition'), str('align', v.align, 'bottom')], [line('SLA')]) })
      : example({ imports: ['Button', 'Tooltip'], body: jsx('Tooltip', [str('label', v.label), str('align', v.align, 'top'), num('enterDelayMs', v.enterDelayMs, 100), flag('defaultOpen', v.defaultOpen)], [line('<Button>Passe o mouse</Button>')]) }),
  props: propTable<Props>()([
    { name: 'label', type: 'ReactNode', default: '—', description: 'Nomeia o gatilho.' },
    { name: 'description', type: 'ReactNode', default: '—', description: 'Descreve o gatilho.' },
    { name: 'align', type: 'PopoverAlignment', default: "'top'", description: 'Posição.' },
    { name: 'enterDelayMs', type: 'number', default: '100', description: 'Demora para abrir.' },
    { name: 'leaveDelayMs', type: 'number', default: '100', description: 'Demora para fechar.' },
    { name: 'defaultOpen', type: 'boolean', default: 'false', description: 'Aberta no início.' },
  ]),
}
export default doc
