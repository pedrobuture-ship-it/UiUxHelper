import { Image, type ImageProps } from '@fluentui/react-components'
import lagarto from '../../../assets/lagarto.svg'
import { example, flag, jsx, propTable, str } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'

const shapes = [
  { value: 'square', hint: 'Cantos retos, o padrão.' },
  { value: 'rounded', hint: 'Cantos suaves, combina com cartões.' },
  { value: 'circular', hint: 'Recorte redondo, para retratos.' },
]

const toProps = (v: Values) => ({
  shape: v.shape as ImageProps['shape'],
  fit: v.fit as ImageProps['fit'],
  bordered: v.bordered as boolean,
  shadow: v.shadow as boolean,
})

const doc: ComponentDoc = {
  controls: [
    { type: 'variant', key: 'shape', label: 'Formato', default: 'rounded', options: shapes },
    {
      type: 'choice',
      key: 'fit',
      label: 'Encaixe',
      default: 'contain',
      options: [
        { value: 'contain', hint: 'A imagem inteira cabe no quadro, podendo sobrar espaço.' },
        { value: 'cover', hint: 'Preenche o quadro, podendo cortar as bordas.' },
        { value: 'none', hint: 'Tamanho original.' },
      ],
    },
    { type: 'boolean', key: 'bordered', label: 'Borda', default: true },
    { type: 'boolean', key: 'shadow', label: 'Sombra', default: false, hint: 'Dá destaque. Use pouco, para não poluir.' },
    { type: 'text', key: 'alt', label: 'Texto alternativo', default: 'Lagarto verde de olhos amarelos', hint: 'Descreva em uma ou duas frases. Não repita o texto da tela.' },
  ],

  // Quadro mais largo que a imagem, para o encaixe fazer diferença.
  Preview: ({ values }) => (
    <div style={{ width: 280, height: 180 }}>
      <Image {...toProps(values)} src={lagarto} alt={String(values.alt)} width={280} height={180} />
    </div>
  ),
  Sample: ({ option }) => (
    <Image src={lagarto} alt="" shape={option as ImageProps['shape']} width={48} height={48} bordered />
  ),

  Usage: () => (
    <Usage
      intro={
        <>
          Use fotos e ilustrações para <b>reforçar uma mensagem</b>. Para representar uma pessoa numa lista,
          use o <b>Avatar</b>.
        </>
      }
      sections={[
        {
          title: 'Encaixe',
          good: { caption: 'O recorte mantém a proporção.', node: <Image src={lagarto} alt="Lagarto" fit="contain" width={150} height={90} bordered /> },
          bad: { caption: 'Esticada, a imagem deforma.', node: <Image src={lagarto} alt="Lagarto esticado" width={190} height={90} bordered /> },
        },
      ]}
      tips={[
        'Toda imagem com significado precisa de alt.',
        'Imagem decorativa leva role="presentation".',
        'Se a imagem funciona como botão ou link, diga isso no texto acessível.',
      ]}
    />
  ),

  code: (v) =>
    example({
      imports: ['Image'],
      body: jsx('Image', [
        { text: 'src="/foto.png"' },
        str('alt', v.alt),
        str('shape', v.shape, 'square'),
        str('fit', v.fit, 'default'),
        flag('bordered', v.bordered),
        flag('shadow', v.shadow),
        { text: 'width={280}' },
        { text: 'height={180}' },
      ]),
    }),

  props: propTable<ImageProps>()([
    { name: 'src', type: 'string', default: '—', description: 'Endereço da imagem.' },
    { name: 'alt', type: 'string', default: '—', description: 'Texto para quem não vê a imagem.' },
    { name: 'shape', type: "'square' | 'rounded' | 'circular'", default: "'square'", description: 'Formato do recorte.' },
    { name: 'fit', type: "'none' | 'center' | 'contain' | 'cover' | 'default'", default: "'default'", description: 'Como a imagem ocupa o espaço.' },
    { name: 'bordered', type: 'boolean', default: 'false', description: 'Borda em volta.' },
    { name: 'shadow', type: 'boolean', default: 'false', description: 'Sombra.' },
    { name: 'block', type: 'boolean', default: 'false', description: 'Ocupa toda a largura.' },
  ]),
}

export default doc
