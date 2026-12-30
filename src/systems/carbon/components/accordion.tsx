import { Accordion, AccordionItem, type AccordionProps } from '@carbon/react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const items = [
  ['Como funciona a cobrança?', 'A fatura fecha no dia 1º e vence no dia 10.'],
  ['Posso mudar de plano?', 'Sim, a qualquer momento. A diferença é proporcional.'],
  ['Como cancelar?', 'Em Configurações, na aba Plano.'],
]

const doc: ComponentDoc = {
  controls: [
    choice('align', 'Seta', 'end', [['end', 'À direita', 'O padrão.'], ['start', 'À esquerda', 'Alinhada ao texto, em áreas estreitas.']]),
    choice('size', 'Altura', 'md', ['sm', 'md', 'lg']),
    bool('isFlush', 'Linhas alinhadas ao texto', false, { hint: 'Só vale com a seta à direita.' }),
    bool('ordered', 'Lista numerada', false),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div style={{ width: 360, maxWidth: '100%', textAlign: 'left' }}>
      <Accordion align={values.align as AccordionProps['align']} size={values.size as AccordionProps['size']} isFlush={values.isFlush as boolean} ordered={values.ordered as boolean} disabled={values.disabled as boolean}>
        {items.map(([title, body]) => (
          <AccordionItem key={title} title={title}>
            <p>{body}</p>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  ),
  Usage: () => (
    <Usage
      intro="Seções que abrem e fecham, para encurtar uma página quando a pessoa só precisa de parte do conteúdo."
      sections={[
        {
          title: 'O que esconder',
          good: { caption: 'Perguntas independentes; o título já responde se vale abrir.', node: <Accordion><AccordionItem title="Posso mudar de plano?">Sim.</AccordionItem></Accordion> },
          bad: { caption: 'Informação que todos precisam ler não deve ficar escondida.', node: <Accordion><AccordionItem title="Leia antes de pagar">A cobrança é imediata.</AccordionItem></Accordion> },
        },
      ]}
    />
  ),
  code: (v) => example({ imports: ['Accordion', 'AccordionItem'], body: jsx('Accordion', [str('align', v.align, 'end'), str('size', v.size, 'md'), flag('isFlush', v.isFlush), flag('ordered', v.ordered), flag('disabled', v.disabled)], [line('<AccordionItem title="Como funciona a cobrança?">'), line('  <p>A fatura fecha no dia 1º.</p>'), line('</AccordionItem>')]) }),
  props: propTable<AccordionProps>()([
    { name: 'align', type: "'start' | 'end'", default: "'end'", description: 'Lado da seta.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Altura do cabeçalho.' },
    { name: 'isFlush', type: 'boolean', default: 'false', description: 'Alinha as linhas ao texto.' },
    { name: 'ordered', type: 'boolean', default: 'false', description: 'Usa <ol>.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa todos.' },
  ]),
}
export default doc
