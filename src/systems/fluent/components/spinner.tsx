import { Spinner, type SpinnerProps } from '@fluentui/react-components'
import { example, jsx, propTable, str } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'

const positions = [
  { value: 'after', hint: 'Texto ao lado, o padrão.' },
  { value: 'below', hint: 'Texto embaixo, bom no centro de uma área.' },
  { value: 'before', hint: 'Texto antes do giro.' },
  { value: 'above', hint: 'Texto em cima.' },
]

const toProps = (v: Values): SpinnerProps => ({
  labelPosition: v.labelPosition as SpinnerProps['labelPosition'],
  size: v.size as SpinnerProps['size'],
  label: String(v.label) || undefined,
})

const doc: ComponentDoc = {
  controls: [
    { type: 'variant', key: 'labelPosition', label: 'Posição do texto', default: 'after', options: positions },
    { type: 'text', key: 'label', label: 'Texto', default: 'Salvando …', hint: 'Até três palavras, repetindo o verbo da ação. Evite "Carregando".' },
    {
      type: 'choice',
      key: 'size',
      label: 'Tamanho',
      default: 'medium',
      options: [
        { value: 'tiny', label: 'PP' },
        { value: 'small', label: 'P' },
        { value: 'medium', label: 'M' },
        { value: 'large', label: 'G' },
        { value: 'huge', label: 'GG' },
      ],
    },
  ],

  Preview: ({ values }) => <Spinner {...toProps(values)} />,
  Sample: ({ option }) => <Spinner size="tiny" label="Aa" labelPosition={option as SpinnerProps['labelPosition']} />,

  Usage: () => (
    <Usage
      intro={
        <>
          Para processos que levam <b>mais de um segundo</b> e não têm previsão. Se dá para saber quanto
          falta, use a <b>Progress bar</b>.
        </>
      }
      sections={[
        {
          title: 'Texto',
          good: { caption: 'Diz o que está acontecendo.', node: <Spinner label="Enviando pedido …" /> },
          bad: { caption: 'Vago: carregando o quê?', node: <Spinner label="Carregando" /> },
        },
      ]}
      tips={[
        'Acima de três segundos, sempre com texto.',
        'Centralize sobre o trecho que carrega, sem bloquear o resto.',
      ]}
    />
  ),

  code: (v) =>
    example({
      imports: ['Spinner'],
      body: jsx('Spinner', [
        str('label', v.label, ''),
        str('labelPosition', v.labelPosition, 'after'),
        str('size', v.size, 'medium'),
      ]),
    }),

  props: propTable<SpinnerProps>()([
    { name: 'label', type: 'Slot', default: '—', description: 'Texto, ligado ao spinner para leitores de tela.' },
    { name: 'labelPosition', type: "'above' | 'below' | 'before' | 'after'", default: "'after'", description: 'Posição do texto.' },
    { name: 'size', type: "'extra-tiny' a 'huge'", default: "'medium'", description: 'Tamanho.' },
    { name: 'appearance', type: "'primary' | 'inverted'", default: "'primary'", description: 'Use inverted sobre fundos escuros da marca.' },
    { name: 'delay', type: 'number', default: '0', description: 'Espera, em ms, antes de aparecer.' },
  ]),
}

export default doc
