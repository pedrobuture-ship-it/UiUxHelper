import { Collapsible, CollapsibleGroup, type CollapsibleGroupProps } from '@astryxdesign/core/Collapsible'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const questions = [
  ['prazo', 'Qual é o prazo?', 'De 2 a 9 dias úteis, conforme a região.'],
  ['troca', 'Posso trocar?', 'Sim, em até 30 dias.'],
  ['nota', 'Vem nota fiscal?', 'Sempre, por e-mail.'],
] as const

const doc: ComponentDoc = {
  controls: [
    choice('type', 'Abertos ao mesmo tempo', 'single', [['single', 'Um'], ['multiple', 'Vários']]),
    choice('density', 'Densidade', 'balanced', [['compact', 'Compacta'], ['balanced', 'Média'], ['spacious', 'Folgada']]),
    choice('chevronPosition', 'Seta', 'end', [['start', 'No começo'], ['end', 'No fim']]),
    bool('hasDividers', 'Linhas', true),
    bool('isDisabled', 'Último desativado'),
  ],
  Preview: ({ values }) => (
    <div className="ax-wide">
      <CollapsibleGroup
        key={String(values.type)}
        type={values.type as CollapsibleGroupProps['type']}
        defaultValue={values.type === 'multiple' ? ['prazo'] : 'prazo'}
        density={values.density as CollapsibleGroupProps['density']}
        chevronPosition={values.chevronPosition as CollapsibleGroupProps['chevronPosition']}
        hasDividers={values.hasDividers as boolean}
      >
        {questions.map(([value, question, answer]) => (
          <Collapsible key={value} value={value} trigger={question} isDisabled={value === 'nota' && (values.isDisabled as boolean)}>
            {answer}
          </Collapsible>
        ))}
      </CollapsibleGroup>
    </div>
  ),
  Usage: () => (
    <Usage
      intro={<>Collapsible <b>mostra e esconde um trecho</b> atrás de um título; CollapsibleGroup coordena vários.</>}
      sections={[
        {
          title: 'O que esconder',
          good: { caption: 'Detalhes que só alguns procuram.', node: <Collapsible trigger="Opções avançadas" defaultIsOpen={false}>Ajustes raros.</Collapsible> },
          bad: { caption: 'Informação obrigatória escondida passa batida.', node: <Collapsible trigger="Saiba mais" defaultIsOpen={false}>A assinatura renova sozinha e cobra todo mês.</Collapsible> },
        },
      ]}
      tips={['O título tem que dizer o que há dentro.', 'No máximo dois níveis.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Collapsible', 'CollapsibleGroup'],
      body: jsx(
        'CollapsibleGroup',
        [str('type', v.type, 'single'), line(v.type === 'multiple' ? "defaultValue={['prazo']}" : 'defaultValue="prazo"', 'type'), str('density', v.density, ''), str('chevronPosition', v.chevronPosition, 'end'), flag('hasDividers', v.hasDividers)],
        [
          line('<Collapsible value="prazo" trigger="Qual é o prazo?">De 2 a 9 dias úteis.</Collapsible>'),
          line(`<Collapsible value="troca" trigger="Posso trocar?"${v.isDisabled ? ' isDisabled' : ''}>Sim, em até 30 dias.</Collapsible>`, 'isDisabled'),
        ],
      ),
    }),
  props: propTable<CollapsibleGroupProps>()([
    { name: 'children', type: 'ReactNode', default: '—', description: 'Collapsible com value e trigger.' },
    { name: 'type', type: "'single' | 'multiple'", default: "'single'", description: 'Quantos abrem juntos.' },
    { name: 'defaultValue', type: 'string | string[]', default: '—', description: 'Abertos no começo.' },
    { name: 'value', type: 'string | string[]', default: '—', description: 'Controlado por você.' },
    { name: 'onChange', type: '(value) => void', default: '—', description: 'Mudança.' },
    { name: 'hasDividers', type: 'boolean', default: 'false', description: 'Linhas entre itens.' },
    { name: 'density', type: "'compact' | 'balanced' | 'spacious'", default: '—', description: 'Espaçamento.' },
    { name: 'chevronPosition', type: "'start' | 'end'", default: "'end'", description: 'Lado da seta.' },
  ]),
}

export default doc
