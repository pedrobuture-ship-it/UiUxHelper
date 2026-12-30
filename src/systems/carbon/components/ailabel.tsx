import { AILabel, AILabelContent, type AILabelProps } from '@carbon/react'
import { jsx, line, propTable, str } from '../../code'
import { choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const Demo = ({ values }: { values: Values }) => (
  <AILabel kind={values.kind as AILabelProps['kind']} size={values.size as AILabelProps['size']} align={values.align as AILabelProps['align']} autoAlign textLabel={values.kind === 'inline' ? String(values.textLabel) : undefined}>
    <AILabelContent>
      <div className="stack">
        <strong>Explicação</strong>
        <span>{String(values.explanation)}</span>
      </div>
    </AILabelContent>
  </AILabel>
)

const doc: ComponentDoc = {
  controls: [
    choice('kind', 'Tipo', 'default', [['default', 'Selo', 'Para cantos de campos e cartões.'], ['inline', 'Em linha', 'Junto de um texto, com rótulo.']]),
    choice('size', 'Tamanho', 'md', ['mini', '2xs', 'xs', 'sm', 'md', 'lg', 'xl']),
    choice('align', 'Abre', 'bottom-left', [['bottom-left', 'Abaixo'], ['right', 'Direita'], ['top', 'Acima']]),
    txt('textLabel', 'Rótulo (em linha)', 'Gerado por IA'),
    txt('explanation', 'Explicação', 'Resumo criado a partir das últimas 30 conversas.'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro="Marca o que foi gerado ou sugerido por IA e explica como, num popover. É o ponto de entrada para a transparência do Carbon for AI."
      tips={['Sempre explique a origem e os limites no conteúdo do popover.', 'Ofereça voltar ao valor humano quando a pessoa puder editar o gerado.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['AILabel', 'AILabelContent'],
      body: jsx('AILabel', [str('kind', v.kind, 'default'), str('size', v.size, 'xs'), str('align', v.align), v.kind === 'inline' && str('textLabel', v.textLabel)], [line('<AILabelContent>'), line(`  <p>${String(v.explanation).replace(/[<>{}]/g, '')}</p>`, 'explanation'), line('</AILabelContent>')]),
    }),
  props: propTable<AILabelProps>()([
    { name: 'kind', type: "'default' | 'inline'", default: "'default'", description: 'Selo ou texto em linha.' },
    { name: 'size', type: "'mini' | '2xs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: "'xs'", description: 'Tamanho do selo.' },
    { name: 'textLabel', type: 'string', default: '—', description: 'Texto ao lado, no tipo inline.' },
    { name: 'align', type: 'PopoverAlignment', default: '—', description: 'Onde o popover abre.' },
    { name: 'autoAlign', type: 'boolean', default: 'false', description: 'Reposiciona para caber na tela.' },
    { name: 'revertActive', type: 'boolean', default: 'false', description: 'Mostra o botão de voltar ao valor original.' },
  ]),
}
export default doc
