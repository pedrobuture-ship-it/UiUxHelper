import LoadingBar, { type LoadingBarProps } from '@cloudscape-design/chat-components/loading-bar'
import Box from '@cloudscape-design/components/box'
import LiveRegion from '@cloudscape-design/components/live-region'
import { propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on } from '../kit'

function Demo({ values }: { values: Values }) {
  return (
    <div className="cs-field">
      {values.text ? (
        <LiveRegion>
          <Box color="text-body-secondary" padding={{ bottom: 'xs' }}>
            Gerando resposta
          </Box>
        </LiveRegion>
      ) : null}
      <LoadingBar variant={values.variant as LoadingBarProps['variant']} />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('variant', 'Variante', 'gen-ai', [
      ['gen-ai', 'IA', 'A barra inteira.'],
      ['gen-ai-masked', 'IA esmaecida', 'Com as pontas suaves.'],
    ]),
    bool('text', 'Texto junto', true, { prop: false }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Barra animada de <b>espera sem duração conhecida</b>, para conteúdo sendo gerado por IA.
        </>
      }
      sections={[
        {
          title: 'Texto',
          good: { caption: 'Diz o que está acontecendo.', node: <Demo values={{ variant: 'gen-ai', text: true }} /> },
          bad: { caption: 'A barra sozinha não informa.', node: <Demo values={{ variant: 'gen-ai' }} /> },
        },
      ]}
      tips={['Fora de IA generativa, use Spinner ou Progress bar.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['LoadingBar'],
      body: ['<div>', on('text', v.text, '  <div>Gerando resposta</div>'), { key: 'variant', text: `  <LoadingBar variant="${v.variant}" />` }, '</div>'],
    }),
  props: propTable<LoadingBarProps>()([{ name: 'variant', type: "'gen-ai' | 'gen-ai-masked'", default: '—', description: 'Aparência.' }]),
}

export default doc
