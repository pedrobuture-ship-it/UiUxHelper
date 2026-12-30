import { SkeletonIcon, SkeletonPlaceholder, SkeletonText, type SkeletonTextProps } from '@carbon/react'
import { flag, jsx, num, propTable, str } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const Demo = ({ values }: { values: Values }) =>
  values.shape === 'text' ? (
    <div style={{ width: '100%', maxWidth: 320 }}>
      <SkeletonText heading={values.heading as boolean} paragraph={values.paragraph as boolean} lineCount={Number(values.lineCount)} width="100%" />
    </div>
  ) : values.shape === 'icon' ? (
    <SkeletonIcon />
  ) : (
    <SkeletonPlaceholder />
  )

const doc: ComponentDoc = {
  controls: [
    choice('shape', 'Forma', 'text', [['text', 'Texto'], ['icon', 'Ícone'], ['box', 'Bloco']], { prop: false }),
    bool('heading', 'É um título'),
    bool('paragraph', 'Parágrafo', true),
    range('lineCount', 'Linhas', 3, [1, 6, 1]),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro="Silhueta do conteúdo enquanto ele carrega. Reduz a sensação de espera porque mostra o que vem."
      sections={[
        {
          title: 'Fidelidade',
          good: { caption: 'Mesma estrutura do conteúdo: título e linhas.', node: <div><SkeletonText heading width="60%" /><SkeletonText paragraph lineCount={3} /></div> },
          bad: { caption: 'Um bloco genérico não antecipa nada.', node: <SkeletonPlaceholder /> },
        },
      ]}
      tips={['Não use skeleton em botões, menus ou notificações.', 'Vários componentes têm a própria versão, como DataTableSkeleton.']}
    />
  ),
  code: (v) => {
    const name = v.shape === 'text' ? 'SkeletonText' : v.shape === 'icon' ? 'SkeletonIcon' : 'SkeletonPlaceholder'
    return example({ imports: [name], body: jsx(name, v.shape === 'text' ? [flag('heading', v.heading), flag('paragraph', v.paragraph), num('lineCount', v.lineCount, 3)] : []) })
  },
  props: propTable<SkeletonTextProps>()([
    { name: 'heading', type: 'boolean', default: 'false', description: 'Altura de título.' },
    { name: 'paragraph', type: 'boolean', default: 'false', description: 'Várias linhas.' },
    { name: 'lineCount', type: 'number', default: '3', description: 'Quantas linhas no parágrafo.' },
    { name: 'width', type: 'string', default: "'100%'", description: 'Largura.' },
  ]),
}
export default doc
