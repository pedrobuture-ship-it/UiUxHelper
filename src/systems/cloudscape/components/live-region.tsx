import Box from '@cloudscape-design/components/box'
import Button from '@cloudscape-design/components/button'
import LiveRegion, { type LiveRegionProps } from '@cloudscape-design/components/live-region'
import SpaceBetween from '@cloudscape-design/components/space-between'
import { useState } from 'react'
import { propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [count, setCount] = useState(3)
  return (
    <div className="cs-field">
      <SpaceBetween size="s">
        <Button onClick={() => setCount(count + 1)}>Buscar de novo</Button>
        <LiveRegion assertive={values.assertive as boolean} hidden={values.hidden as boolean}>
          {count} filas encontradas
        </LiveRegion>
        {values.hidden ? (
          <Box variant="small" color="text-body-secondary">
            O texto está escondido: só o leitor de tela o anuncia.
          </Box>
        ) : null}
      </SpaceBetween>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [bool('assertive', 'Interromper a leitura'), bool('hidden', 'Escondido na tela')],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Parte sem aparência própria que faz o leitor de tela <b>anunciar uma mudança</b> da página.
        </>
      }
      sections={[
        {
          title: 'Mensagem',
          good: { caption: 'Curta, em uma ou duas frases.', node: <LiveRegion>3 filas encontradas</LiveRegion> },
          bad: { caption: 'Anunciar a tabela inteira cansa.', node: <LiveRegion>A busca terminou e agora a tabela mostra as filas pedidos, pagamentos e avisos, com tipo, região, retenção, consumo e estado de cada uma delas.</LiveRegion> },
        },
      ]}
      tips={['Muitos componentes já anunciam suas mudanças; confira antes de somar outro.', 'Interrompa a leitura só no que for urgente.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['LiveRegion'],
      extraImports: [useStateImport],
      setup: ['const [count] = useState(3)'],
      body: ['<LiveRegion', on('assertive', v.assertive, '  assertive'), on('hidden', v.hidden, '  hidden'), '>', '  {count} filas encontradas', '</LiveRegion>'],
    }),
  props: propTable<LiveRegionProps>()([
    { name: 'children', type: 'ReactNode', default: '—', description: 'O que anunciar.' },
    { name: 'assertive', type: 'boolean', default: 'false', description: 'Interrompe o que está sendo lido.' },
    { name: 'hidden', type: 'boolean', default: 'false', description: 'Não aparece na tela.' },
    { name: 'tagName', type: "'div' | 'span'", default: "'div'", description: 'Marcação.' },
  ]),
}

export default doc
