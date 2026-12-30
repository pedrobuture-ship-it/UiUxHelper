import { Accordion, AccordionItem, AccordionItemPanel, AccordionItemTitle, type AccordionProps } from '@react-spectrum/s2'
import { style } from '@react-spectrum/s2/style' with { type: 'macro' }
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, sizes, type Size } from '../kit'

const faq = [
  ['prazo', 'Qual é o prazo?', 'De três a sete dias úteis.'],
  ['troca', 'Posso trocar?', 'Sim, em até trinta dias.'],
  ['nota', 'Recebo nota?', 'A nota segue por e-mail.'],
]

const items = faq.map(([id, title, body]) => (
  <AccordionItem key={id} id={id}>
    <AccordionItemTitle>{title}</AccordionItemTitle>
    <AccordionItemPanel>{body}</AccordionItemPanel>
  </AccordionItem>
))

const toProps = (v: Values): Omit<AccordionProps, 'children'> => ({
  size: v.size as Size,
  density: v.density as AccordionProps['density'],
  isQuiet: v.isQuiet as boolean,
  allowsMultipleExpanded: v.allowsMultipleExpanded as boolean,
  isDisabled: v.isDisabled as boolean,
})

const doc: ComponentDoc = {
  controls: [
    sizes(),
    choice('density', 'Densidade', 'regular', [['compact', 'Compacta'], ['regular', 'Normal'], ['spacious', 'Folgada']]),
    bool('allowsMultipleExpanded', 'Várias abertas'),
    bool('isQuiet', 'Discreto'),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div className="sp-narrow">
      <Accordion key={String(values.allowsMultipleExpanded)} {...toProps(values)} defaultExpandedKeys={['prazo']} styles={style({ width: 'full' })}>
        {items}
      </Accordion>
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Accordion empilha <b>seções que abrem e fecham</b>: mostra os títulos e deixa a pessoa pedir o detalhe.
        </>
      }
      sections={[
        {
          title: 'Esconder só o que pode esperar',
          good: { caption: 'Perguntas independentes; cada um abre a sua.', node: <Accordion styles={style({ width: 'full' })}>{items}</Accordion> },
          bad: {
            caption: 'Um passo obrigatório escondido é um passo que se perde.',
            node: (
              <Accordion styles={style({ width: 'full' })}>
                <AccordionItem id="p">
                  <AccordionItemTitle>Pagamento (obrigatório)</AccordionItemTitle>
                  <AccordionItemPanel>Escolha o cartão.</AccordionItemPanel>
                </AccordionItem>
              </Accordion>
            ),
          },
        },
      ]}
      tips={['Não use acordeão para tudo: texto corrido com títulos costuma ler melhor.', 'Para uma seção só, use Disclosure.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Accordion', 'AccordionItem', 'AccordionItemPanel', 'AccordionItemTitle'],
      body: jsx(
        'Accordion',
        [
          str('size', v.size, 'M'),
          str('density', v.density, 'regular'),
          flag('allowsMultipleExpanded', v.allowsMultipleExpanded),
          flag('isQuiet', v.isQuiet),
          flag('isDisabled', v.isDisabled),
          line("defaultExpandedKeys={['prazo']}"),
        ],
        faq.flatMap(([id, title, body]) => jsx('AccordionItem', [line(`id="${id}"`)], [line(`<AccordionItemTitle>${title}</AccordionItemTitle>`), line(`<AccordionItemPanel>${body}</AccordionItemPanel>`)])),
      ),
    }),
  props: propTable<AccordionProps>()([
    { name: 'expandedKeys', type: 'Iterable<Key>', default: '—', description: 'Abertas (controlado).' },
    { name: 'defaultExpandedKeys', type: 'Iterable<Key>', default: '—', description: 'Abertas no começo.' },
    { name: 'onExpandedChange', type: '(keys) => void', default: '—', description: 'Chamado ao abrir ou fechar.' },
    { name: 'allowsMultipleExpanded', type: 'boolean', default: 'false', description: 'Várias abertas ao mesmo tempo.' },
    { name: 'size', type: "'S' | 'M' | 'L' | 'XL'", default: "'M'", description: 'Tamanho.' },
    { name: 'density', type: "'compact' | 'regular' | 'spacious'", default: "'regular'", description: 'Espaço interno.' },
    { name: 'isQuiet', type: 'boolean', default: 'false', description: 'Sem divisórias fortes.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa tudo.' },
  ]),
}

export default doc
