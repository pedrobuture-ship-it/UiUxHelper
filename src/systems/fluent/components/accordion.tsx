import { Accordion, AccordionHeader, AccordionItem, AccordionPanel, type AccordionHeaderProps, type AccordionProps } from '@fluentui/react-components'
import { bool, choice } from '../../controls'
import { example, flag, jsx, line, propTable, str } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'

const questions = [
  ['Qual o prazo de entrega?', 'De dois a cinco dias úteis, conforme a cidade.'],
  ['Vocês dão garantia?', 'Sim, 90 dias para serviços e peças.'],
  ['Aceitam Pix?', 'Aceitamos Pix, cartão e dinheiro.'],
]

function Faq({ multiple, collapsible, size, expandIconPosition }: { multiple?: boolean; collapsible?: boolean; size?: AccordionHeaderProps['size']; expandIconPosition?: AccordionHeaderProps['expandIconPosition'] }) {
  return (
    <Accordion multiple={multiple} collapsible={collapsible}>
      {questions.map(([q, a]) => (
        <AccordionItem key={q} value={q}>
          <AccordionHeader size={size} expandIconPosition={expandIconPosition}>
            {q}
          </AccordionHeader>
          <AccordionPanel>{a}</AccordionPanel>
        </AccordionItem>
      ))}
    </Accordion>
  )
}

const toProps = (v: Values) => ({
  multiple: v.multiple as boolean,
  collapsible: v.collapsible as boolean,
  size: v.size as AccordionHeaderProps['size'],
  expandIconPosition: v.expandIconPosition as AccordionHeaderProps['expandIconPosition'],
})

const doc: ComponentDoc = {
  controls: [
    bool('multiple', 'Vários abertos', false, { hint: 'Só se isso não sobrecarregar a tela.' }),
    bool('collapsible', 'Pode fechar todos', true),
    choice('size', 'Tamanho do título', 'medium', [['small', 'P'], ['medium', 'M'], ['large', 'G'], ['extra-large', 'GG']]),
    choice('expandIconPosition', 'Seta', 'start', [['start', 'No início'], ['end', 'No fim']], { hint: 'Mantenha o mesmo lado em todo o produto.' }),
  ],

  Preview: ({ values }) => (
    <div className="wide">
      <Faq key={`${values.multiple}-${values.collapsible}`} {...toProps(values)} />
    </div>
  ),

  Usage: () => (
    <Usage
      intro={
        <>
          Agrupa <b>seções relacionadas que abrem e fecham</b>, como perguntas frequentes. Para dados em
          hierarquia, use <b>Tree</b>.
        </>
      }
      tips={[
        'Nunca esconda aqui uma informação necessária para a tarefa atual.',
        'Não faça um item depender do que está em outro.',
        'Comece fechado, a menos que abrir ajude.',
        'Títulos curtos, que antecipem o conteúdo, sem ponto final.',
      ]}
    />
  ),

  code: (v) =>
    example({
      imports: ['Accordion', 'AccordionHeader', 'AccordionItem', 'AccordionPanel'],
      body: jsx(
        'Accordion',
        [flag('multiple', v.multiple), flag('collapsible', v.collapsible)],
        jsx(
          'AccordionItem',
          [{ text: 'value="prazo"' }],
          [
            ...jsx('AccordionHeader', [str('size', v.size, 'medium'), str('expandIconPosition', v.expandIconPosition, 'start')], [line(questions[0][0])]),
            line(`<AccordionPanel>${questions[0][1]}</AccordionPanel>`),
          ],
        ),
      ),
    }),

  props: propTable<AccordionProps & AccordionHeaderProps>()([
    { name: 'multiple', type: 'boolean', default: 'false', description: 'Permite vários painéis abertos (Accordion).' },
    { name: 'collapsible', type: 'boolean', default: 'false', description: 'Permite fechar todos (Accordion).' },
    { name: 'openItems', type: 'string[]', default: '—', description: 'Itens abertos, quando controlado (Accordion).' },
    { name: 'defaultOpenItems', type: 'string[]', default: '—', description: 'Itens abertos no início (Accordion).' },
    { name: 'size', type: "'small' | 'medium' | 'large' | 'extra-large'", default: "'medium'", description: 'Tamanho do título (AccordionHeader).' },
    { name: 'expandIconPosition', type: "'start' | 'end'", default: "'start'", description: 'Lado da seta (AccordionHeader).' },
  ]),
}

export default doc
