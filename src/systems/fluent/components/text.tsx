import { Text, type TextProps } from '@fluentui/react-components'
import { example, flag, jsx, num, propTable, str, text } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'

const weights = [
  { value: 'regular', hint: 'Texto corrido.' },
  { value: 'medium', hint: 'Um leve destaque.' },
  { value: 'semibold', hint: 'Títulos e rótulos.' },
  { value: 'bold', hint: 'Destaque forte. Use pouco.' },
]

const toProps = (v: Values): TextProps => ({
  weight: v.weight as TextProps['weight'],
  size: Number(v.size) as TextProps['size'],
  align: v.align as TextProps['align'],
  font: v.font as TextProps['font'],
  italic: v.italic as boolean,
  underline: v.underline as boolean,
  truncate: v.truncate as boolean,
  wrap: !v.truncate,
})

const doc: ComponentDoc = {
  controls: [
    { type: 'variant', key: 'weight', label: 'Peso', default: 'regular', options: weights },
    { type: 'text', key: 'label', prop: 'children', label: 'Texto', default: 'Seu pedido foi confirmado e chega em até três dias úteis.' },
    { type: 'range', key: 'size', label: 'Tamanho', default: 400, min: 100, max: 1000, step: 100, hint: 'De 100 a 1000 na escala do Fluent; 300 é o padrão.' },
    {
      type: 'choice',
      key: 'align',
      label: 'Alinhamento',
      default: 'start',
      options: [
        { value: 'start', label: 'Início', hint: 'O mais fácil de ler.' },
        { value: 'center', label: 'Centro', hint: 'Só em trechos curtos.' },
        { value: 'end', label: 'Fim', hint: 'Raro, como números em colunas.' },
      ],
    },
    {
      type: 'choice',
      key: 'font',
      label: 'Fonte',
      default: 'base',
      options: [
        { value: 'base', label: 'Padrão' },
        { value: 'monospace', label: 'Código' },
        { value: 'numeric', label: 'Números' },
      ],
    },
    { type: 'boolean', key: 'italic', label: 'Itálico', default: false },
    { type: 'boolean', key: 'underline', label: 'Sublinhado', default: false, hint: 'Cuidado: parece link.' },
    { type: 'boolean', key: 'truncate', label: 'Cortar com …', default: false, hint: 'Uma linha só. Precisa de wrap={false} e de um elemento em bloco.' },
  ],

  Preview: ({ values }) => (
    <div className="wide boxed">
      <Text {...toProps(values)} block>
        {String(values.label)}
      </Text>
    </div>
  ),
  Sample: ({ option }) => <Text weight={option as TextProps['weight']}>Texto</Text>,

  Usage: () => (
    <Usage
      intro={
        <>
          Texto comum com a tipografia do Fluent. Para algo clicável, use <b>Link</b>. Há atalhos prontos,
          como Title1, Body1 e Caption1.
        </>
      }
      sections={[
        {
          title: 'Alinhamento',
          good: { caption: 'À esquerda, o olho acha o começo de cada linha.', node: <Text block>O relatório mensal reúne vendas, despesas e o saldo de cada unidade.</Text> },
          bad: { caption: 'Justificado na web cria buracos entre as palavras.', node: <Text block align="justify">O relatório mensal reúne vendas, despesas e o saldo de cada unidade.</Text> },
        },
      ]}
      tips={[
        'Text vira um span: use a prop as para títulos e parágrafos de verdade.',
        'Não passe um significado só pela aparência da fonte.',
      ]}
    />
  ),

  code: (v) =>
    example({
      imports: ['Text'],
      body: jsx(
        'Text',
        [
          str('weight', v.weight, 'regular'),
          num('size', v.size, 300),
          str('align', v.align, 'start'),
          str('font', v.font, 'base'),
          flag('italic', v.italic),
          flag('underline', v.underline),
          flag('truncate', v.truncate),
          v.truncate ? { key: 'truncate', text: 'wrap={false}' } : false,
          { text: 'block' },
        ],
        [text('label', v.label)],
      ),
    }),

  props: propTable<TextProps>()([
    { name: 'size', type: '100 a 1000', default: '300', description: 'Tamanho na escala tipográfica.' },
    { name: 'weight', type: "'regular' | 'medium' | 'semibold' | 'bold'", default: "'regular'", description: 'Peso.' },
    { name: 'align', type: "'start' | 'center' | 'end' | 'justify'", default: "'start'", description: 'Alinhamento (precisa de block).' },
    { name: 'font', type: "'base' | 'monospace' | 'numeric'", default: "'base'", description: 'Família da fonte.' },
    { name: 'italic', type: 'boolean', default: 'false', description: 'Itálico.' },
    { name: 'underline', type: 'boolean', default: 'false', description: 'Sublinhado.' },
    { name: 'strikethrough', type: 'boolean', default: 'false', description: 'Riscado.' },
    { name: 'truncate', type: 'boolean', default: 'false', description: 'Corta com reticências.' },
    { name: 'wrap', type: 'boolean', default: 'true', description: 'Permite quebrar linha.' },
    { name: 'block', type: 'boolean', default: 'false', description: 'Comporta-se como bloco.' },
  ]),
}

export default doc
