import { AspectRatioBox, AspectRatioBoxBody, type AspectRatioBoxProps } from 'baseui/aspect-ratio-box'
import { line, propTable } from '../../code'
import { choice } from '../../controls'
import { landscape } from '../../media'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const ratio = (value: unknown) => {
  const [w, h] = String(value).split('/').map(Number)
  return w / h
}

const doc: ComponentDoc = {
  controls: [choice('aspectRatio', 'Proporção', '16/9', [['1/1', '1:1'], ['4/3', '4:3'], ['16/9', '16:9'], ['21/9', '21:9']])],
  Preview: ({ values }) => (
    <AspectRatioBox width="300px" aspectRatio={ratio(values.aspectRatio)}>
      <AspectRatioBoxBody as="img" src={landscape} alt="Montanhas ao sol" style={{ objectFit: 'cover' }} />
    </AspectRatioBox>
  ),
  Usage: () => <Usage intro="Reserva o espaço de uma imagem ou vídeo na proporção certa, para a página não pular ao carregar." tips={['Use a mesma proporção em todos os itens de uma vitrine.']} />,
  code: (v) =>
    example({
      from: 'aspect-ratio-box',
      imports: ['AspectRatioBox', 'AspectRatioBoxBody'],
      body: [
        { key: 'aspectRatio', text: `<AspectRatioBox width="300px" aspectRatio={${String(v.aspectRatio).replace('/', ' / ')}}>` },
        line('  <AspectRatioBoxBody as="img" src="/serra.jpg" alt="Montanhas ao sol" />'),
        line('</AspectRatioBox>'),
      ],
    }),
  props: propTable<AspectRatioBoxProps>()([{ name: 'aspectRatio', type: 'number', default: '1', description: 'Largura dividida pela altura.' }]),
}
export default doc
