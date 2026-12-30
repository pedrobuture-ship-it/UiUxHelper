import { BrAccordion, type BrAccordionProps } from '@govbr-ds/react-components'
import { flag, jsx, propTable } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const questions = [
  { title: 'Quem pode pedir?', content: 'Qualquer pessoa maior de idade, ou seu representante.' },
  { title: 'Que documentos levar?', content: 'Um documento com foto e um comprovante de residência.' },
  { title: 'Quanto tempo leva?', content: 'O prazo aparece no protocolo do pedido.' },
  { title: 'Quanto custa?', content: 'O serviço deste exemplo é gratuito.' },
]

const doc: ComponentDoc = {
  controls: [range('count', 'Seções', 3, [2, 4, 1], { prop: 'sections' }), bool('unique', 'Uma aberta por vez')],
  Preview: ({ values }) => (
    <div style={{ width: '100%', maxWidth: 420, textAlign: 'left' }}>
      <BrAccordion key={`${values.unique}-${values.count}`} unique={values.unique as boolean} sections={questions.slice(0, Number(values.count))} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Acordeão guarda <b>blocos de conteúdo recolhidos</b>: a pessoa abre só o que interessa.
        </>
      }
      sections={[
        {
          title: 'Títulos',
          good: { caption: 'O título já diz o que há dentro.', node: <BrAccordion sections={questions.slice(0, 2)} /> },
          bad: { caption: 'Obriga a abrir tudo para achar.', node: <BrAccordion sections={[{ title: 'Informações', content: '…' }, { title: 'Mais informações', content: '…' }]} /> },
        },
      ]}
      tips={['Não esconda o que todos precisam ler.', 'Bom para perguntas frequentes.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['BrAccordion'],
      setup: [
        { text: 'const sections = [' },
        ...questions.slice(0, Number(v.count)).map((q) => ({ key: 'count', text: `  { title: '${q.title}', content: '…' },` })),
        { text: ']' },
        { text: '' },
      ],
      body: jsx('BrAccordion', [{ text: 'sections={sections}' }, flag('unique', v.unique)]),
    }),
  props: propTable<BrAccordionProps>()([
    { name: 'sections', type: '{ title, content, active?, id?, onClick? }[]', default: '—', description: 'As seções.' },
    { name: 'unique', type: 'boolean', default: 'false', description: 'Abrir uma fecha as outras.' },
    { name: 'darkMode', type: 'boolean', default: 'false', description: 'Versão para fundo escuro.' },
  ]),
}

export default doc
