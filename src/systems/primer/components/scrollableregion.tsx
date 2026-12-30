import { Text } from '@primer/react'
import { ScrollableRegion } from '@primer/react/experimental'
import type { ComponentProps } from 'react'
import { jsx, line, propTable } from '../../code'
import { range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [range('width', 'Largura da área', 260, [160, 520, 20], { prop: false })],
  Preview: ({ values }) => (
    <div style={{ width: Number(values.width), maxWidth: '100%', border: '1px solid var(--borderColor-default)' }}>
      <ScrollableRegion aria-label="Saída do comando">
        <div style={{ whiteSpace: 'nowrap', padding: 12, textAlign: 'left' }}>
          <Text as="div">$ npm run build</Text>
          <Text as="div">✓ 1284 módulos transformados em 1,9 segundo, sem avisos.</Text>
        </div>
      </ScrollableRegion>
    </div>
  ),
  Usage: () => <Usage intro="Uma área com rolagem que, quando há o que rolar, recebe foco e um nome para quem usa teclado ou leitor de tela." tips={['Experimental: importe de @primer/react/experimental.', 'O aria-label diz o que há dentro.']} />,
  code: () =>
    example({
      from: '@primer/react/experimental',
      imports: ['ScrollableRegion'],
      body: jsx('ScrollableRegion', [{ text: 'aria-label="Saída do comando"' }], [line('<pre>…</pre>')]),
    }),
  props: propTable<ComponentProps<typeof ScrollableRegion>>()([
    { name: 'aria-label', type: 'string', default: '—', description: 'Nome da região (ou aria-labelledby).' },
  ]),
}
export default doc
