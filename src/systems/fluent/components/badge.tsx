import { Badge, type BadgeProps } from '@fluentui/react-components'
import { CheckmarkRegular } from '@fluentui/react-icons'
import { example, iconImport, jsx, propTable, raw, str, text } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'

const appearances = [
  { value: 'filled', hint: 'Preenchido, o padrão. O que mais chama atenção.' },
  { value: 'tint', hint: 'Fundo suave com borda: destaca sem pesar.' },
  { value: 'outline', hint: 'Só o contorno.' },
  { value: 'ghost', hint: 'Só o texto colorido, sem fundo nem borda.' },
]

const colors = [
  { value: 'brand', hint: 'Cor da marca, o padrão.' },
  { value: 'success', hint: 'Deu certo ou está disponível.' },
  { value: 'warning', hint: 'Atenção. Dê um jeito de resolver o problema.' },
  { value: 'danger', hint: 'Erro. Dê um jeito de resolver o problema.' },
  { value: 'severe', hint: 'Problema sério, entre aviso e erro.' },
  { value: 'important', hint: 'Alto contraste, sem significado de status.' },
  { value: 'informative', hint: 'Informação neutra.' },
  { value: 'subtle', hint: 'Quase some no fundo.' },
]

const toProps = (v: Values) => ({
  appearance: v.appearance as BadgeProps['appearance'],
  color: v.color as BadgeProps['color'],
  size: v.size as BadgeProps['size'],
  shape: v.shape as BadgeProps['shape'],
  icon: v.icon ? <CheckmarkRegular /> : undefined,
})

const doc: ComponentDoc = {
  controls: [
    { type: 'variant', key: 'appearance', label: 'Aparência', default: 'filled', options: appearances },
    { type: 'select', key: 'color', label: 'Cor', default: 'success', options: colors },
    { type: 'text', key: 'label', prop: 'children', label: 'Texto', default: 'Aprovado', hint: 'Uma ou duas palavras.' },
    {
      type: 'choice',
      key: 'size',
      label: 'Tamanho',
      default: 'large',
      options: [
        { value: 'small', label: 'P' },
        { value: 'medium', label: 'M' },
        { value: 'large', label: 'G' },
        { value: 'extra-large', label: 'GG' },
      ],
      hint: 'Não misture tamanhos no mesmo lugar.',
    },
    {
      type: 'choice',
      key: 'shape',
      label: 'Formato',
      default: 'circular',
      options: [
        { value: 'circular', label: 'Pílula' },
        { value: 'rounded', label: 'Arredondado' },
        { value: 'square', label: 'Reto' },
      ],
    },
    { type: 'boolean', key: 'icon', label: 'Ícone', default: false },
  ],

  Preview: ({ values }) => <Badge {...toProps(values)}>{String(values.label)}</Badge>,
  Sample: ({ values, option }) => (
    <Badge {...toProps({ ...values, appearance: option, size: 'medium', icon: false })}>Selo</Badge>
  ),

  Usage: () => (
    <Usage
      intro={
        <>
          Use para indicar <b>o status ou uma descrição curta</b> de outra coisa. Coloque o selo junto do
          conteúdo a que ele se refere.
        </>
      }
      sections={[
        {
          title: 'Texto',
          good: {
            caption: 'Curto e direto.',
            node: (
              <div className="row">
                Fatura de março
                <Badge color="warning">Pendente</Badge>
              </div>
            ),
          },
          bad: {
            caption: 'Uma frase inteira não é um selo.',
            node: (
              <div className="row">
                Fatura de março
                <Badge color="warning">O pagamento ainda não foi feito</Badge>
              </div>
            ),
          },
        },
        {
          title: 'Cor',
          good: { caption: 'A cor combina com o significado.', node: <div className="row"><Badge color="danger">Falhou</Badge><Badge color="success">Enviado</Badge></div> },
          bad: { caption: 'Vermelho para sucesso confunde.', node: <div className="row"><Badge color="success">Falhou</Badge><Badge color="danger">Enviado</Badge></div> },
        },
      ]}
      tips={[
        'O selo não recebe foco. Se só tiver ícone, dê um aria-label.',
        'Não há largura máxima embutida: evite textos que precisem ser cortados.',
      ]}
    />
  ),

  code: (v) =>
    example({
      imports: ['Badge'],
      extraImports: [iconImport('icon', v.icon, 'CheckmarkRegular')],
      body: jsx(
        'Badge',
        [
          str('appearance', v.appearance, 'filled'),
          str('color', v.color, 'brand'),
          str('size', v.size, 'medium'),
          str('shape', v.shape, 'circular'),
          raw('icon', v.icon, 'icon={<CheckmarkRegular />}'),
        ],
        [text('label', v.label)],
      ),
    }),

  props: propTable<BadgeProps>()([
    { name: 'appearance', type: "'filled' | 'ghost' | 'outline' | 'tint'", default: "'filled'", description: 'Estilo visual.' },
    { name: 'color', type: colors.map((c) => `'${c.value}'`).join(' | '), default: "'brand'", description: 'Cor semântica.' },
    { name: 'size', type: "'tiny' | 'extra-small' | 'small' | 'medium' | 'large' | 'extra-large'", default: "'medium'", description: 'Tamanho.' },
    { name: 'shape', type: "'circular' | 'rounded' | 'square'", default: "'circular'", description: 'Formato.' },
    { name: 'icon', type: 'Slot', default: '—', description: 'Ícone junto do texto.' },
    { name: 'iconPosition', type: "'before' | 'after'", default: "'before'", description: 'Posição do ícone.' },
  ]),
}

export default doc
