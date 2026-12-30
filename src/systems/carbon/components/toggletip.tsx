import { Button, Link, Toggletip, ToggletipActions, ToggletipButton, ToggletipContent, ToggletipLabel } from '@carbon/react'
import { Information } from '@carbon/icons-react'
import type { ComponentProps } from 'react'
import { jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = ComponentProps<typeof Toggletip>

const Demo = ({ values }: { values: Values }) => (
  <div className="row">
    <ToggletipLabel>{String(values.label)}</ToggletipLabel>
    <Toggletip align={values.align as Props['align']} autoAlign>
      <ToggletipButton label="Mais informações">
        <Information />
      </ToggletipButton>
      <ToggletipContent>
        <p>Soma dos pagamentos confirmados, já sem as taxas.</p>
        {values.actions ? (
          <ToggletipActions>
            <Link href="#/carbon/toggletip">Saiba mais</Link>
            <Button size="sm">Ver extrato</Button>
          </ToggletipActions>
        ) : null}
      </ToggletipContent>
    </Toggletip>
  </div>
)

const doc: ComponentDoc = {
  controls: [txt('label', 'Rótulo', 'Receita líquida', { prop: false }), choice('align', 'Posição', 'bottom', [['top', 'Acima'], ['bottom', 'Abaixo'], ['right', 'Direita']]), bool('actions', 'Com ações', true, { prop: false })],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="Parece uma dica, mas abre com clique e pode conter links e botões. Funciona no toque." tips={['Se o conteúdo é essencial, deixe-o na tela.']} />,
  code: (v) => example({ imports: ['Toggletip', 'ToggletipButton', 'ToggletipContent', ...(v.actions ? ['ToggletipActions'] : [])], body: jsx('Toggletip', [str('align', v.align, 'top')], [line('<ToggletipButton label="Mais informações">?</ToggletipButton>'), line('<ToggletipContent>'), line('  <p>Soma dos pagamentos confirmados.</p>'), ...(v.actions ? [line('  <ToggletipActions>…</ToggletipActions>', 'actions')] : []), line('</ToggletipContent>')]) }),
  props: propTable<Props>()([
    { name: 'align', type: 'PopoverAlignment', default: "'top'", description: 'Posição.' },
    { name: 'autoAlign', type: 'boolean', default: 'false', description: 'Reposiciona para caber.' },
    { name: 'defaultOpen', type: 'boolean', default: 'false', description: 'Aberto no início.' },
    { name: 'as', type: 'ElementType', default: '—', description: 'Elemento de fora.' },
  ]),
}
export default doc
