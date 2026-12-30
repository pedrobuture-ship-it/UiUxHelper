import { useState } from 'react'
import { Accordion, AccordionContent, AccordionItem, AccordionToggle, type AccordionProps } from '@patternfly/react-core'
import { propTable } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lines, state, useStateImport } from '../kit'

const items = [
  ['Como funciona a cobrança?', 'A cobrança é mensal e considera o uso do período anterior.'],
  ['Posso trocar de plano?', 'Sim, a qualquer momento; a diferença é proporcional aos dias.'],
  ['Onde vejo as faturas?', 'Na área Faturamento, em Histórico.'],
  ['Como cancelo?', 'Em Faturamento, escolha Encerrar assinatura.'],
  ['Há desconto anual?', 'Sim, no pagamento antecipado de doze meses.'],
]

function Demo({ values }: { values: Values }) {
  const [open, setOpen] = useState<number[]>([0])
  const toggle = (i: number) => setOpen(open.includes(i) ? open.filter((n) => n !== i) : values.multiple ? [...open, i] : [i])
  return (
    <div className="ptf-wide">
      <Accordion
        asDefinitionList={false}
        headingLevel="h3"
        isBordered={values.isBordered as boolean}
        displaySize={values.displaySize as AccordionProps['displaySize']}
        togglePosition={values.togglePosition as AccordionProps['togglePosition']}
      >
        {items.slice(0, Number(values.count ?? 3)).map(([title, text], i) => (
          <AccordionItem key={title} isExpanded={open.includes(i)}>
            <AccordionToggle id={`pf-acc-${i}`} onClick={() => toggle(i)}>
              {title}
            </AccordionToggle>
            <AccordionContent aria-labelledby={`pf-acc-${i}`}>{text}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('displaySize', 'Tamanho', 'default', [['default', 'Padrão'], ['lg', 'Grande']], { prop: 'displaySize' }),
    choice('togglePosition', 'Lado da seta', 'end', [['start', 'Começo'], ['end', 'Fim']], { prop: 'togglePosition' }),
    range('count', 'Itens', 3, [2, 5, 1]),
    bool('isBordered', 'Com bordas', false, { prop: 'isBordered' }),
    bool('multiple', 'Vários abertos', false),
  ],
  Preview: ({ values }) => <Demo key={String(values.multiple)} values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Lista de títulos que <b>abrem e fecham</b>: dá a visão geral e deixa a pessoa ler só o que interessa.
        </>
      }
      sections={[
        {
          title: 'Conteúdo',
          good: { caption: 'Textos curtos e independentes, como perguntas frequentes.', node: <Demo values={{ count: 3, togglePosition: 'end' }} /> },
          bad: {
            caption: 'Se todo mundo precisa ler, deixe aberto na página.',
            node: (
              <div className="ptf-wide">
                <Accordion asDefinitionList={false}>
                  <AccordionItem>
                    <AccordionToggle id="pf-acc-bad">Aviso obrigatório antes de excluir</AccordionToggle>
                    <AccordionContent>Os dados não voltam.</AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            ),
          },
        },
      ]}
      tips={['Para texto e listas simples; dados comparáveis pedem uma tabela.', 'Hierarquia pede uma árvore (TreeView).', 'Títulos dizem o que há dentro.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Accordion', 'AccordionItem', 'AccordionToggle', 'AccordionContent'],
      extraImports: [useStateImport],
      setup: v.multiple ? [state('open', '[0]'), ...lines('const toggle = (i: number) => setOpen(open.includes(i) ? open.filter((n) => n !== i) : [...open, i])')] : [state('open', '[0]'), ...lines('const toggle = (i: number) => setOpen(open.includes(i) ? [] : [i])')],
      body: lines(
        '<Accordion',
        '  asDefinitionList={false}',
        '  headingLevel="h3"',
        !!v.isBordered && ['  isBordered', 'isBordered'],
        v.displaySize !== 'default' && ['  displaySize="lg"', 'displaySize'],
        v.togglePosition !== 'end' && ['  togglePosition="start"', 'togglePosition'],
        '>',
        ...items.slice(0, Number(v.count)).flatMap(([title, text], i): [string, string][] => [
          [`  <AccordionItem isExpanded={open.includes(${i})}>`, i === 0 ? 'multiple' : 'count'],
          [`    <AccordionToggle id="item-${i}" onClick={() => toggle(${i})}>${title}</AccordionToggle>`, 'count'],
          [`    <AccordionContent>${text}</AccordionContent>`, 'count'],
          ['  </AccordionItem>', 'count'],
        ]),
        '</Accordion>',
      ),
    }),
  props: propTable<AccordionProps>()([
    { name: 'isBordered', type: 'boolean', default: 'false', description: 'Linhas entre os itens.' },
    { name: 'displaySize', type: "'default' | 'lg'", default: "'default'", description: 'Tamanho do texto e do espaçamento.' },
    { name: 'togglePosition', type: "'start' | 'end'", default: "'end'", description: 'Lado da seta.' },
    { name: 'headingLevel', type: "'h1' … 'h6'", default: "'h3'", description: 'Nível dos títulos, quando não é lista de definições.' },
    { name: 'asDefinitionList', type: 'boolean', default: 'true', description: 'Marca como lista de definições (dl/dt/dd).' },
  ]),
}

export default doc
