import { Truncate, type TruncateProps } from '@patternfly/react-core'
import { jsx, propTable } from '../../code'
import { bool, choice, range, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { attr, example } from '../kit'

function Demo({ values }: { values: Values }) {
  return (
    <div style={{ width: Number(values.width ?? 220), maxWidth: '100%' }}>
      <Truncate
        key={JSON.stringify(values)}
        content={String(values.content)}
        position={values.position as TruncateProps['position']}
        maxCharsDisplayed={values.byChars ? Number(values.maxChars) : undefined}
        trailingNumChars={!values.byChars && values.position === 'middle' ? 8 : undefined}
      />
    </div>
  )
}

const long = 'registry.exemplo.com.br/equipe-cobranca/pagamentos-api:2.14.0-rc.3'

const doc: ComponentDoc = {
  controls: [
    txt('content', 'Texto', long, { prop: 'content' }),
    choice('position', 'Onde cortar', 'end', [['start', 'Começo'], ['middle', 'Meio'], ['end', 'Fim']], { prop: 'position' }),
    range('width', 'Largura da caixa', 220, [120, 480, 20]),
    bool('byChars', 'Cortar por caracteres', false, { prop: 'maxCharsDisplayed' }),
    range('maxChars', 'Caracteres visíveis', 24, [8, 60, 2], { prop: 'maxCharsDisplayed', hint: 'Vale com o corte por caracteres.' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Corta um texto que não cabe, com <b>reticências</b>, e mostra o texto inteiro numa dica ao passar o mouse ou focar.
        </>
      }
      sections={[
        {
          title: 'Onde cortar',
          good: { caption: 'Em endereços e nomes com versão, corte no meio para manter o final.', node: <Demo values={{ content: long, position: 'middle', width: 200 }} /> },
          bad: { caption: 'Cortar o fim esconde justamente a versão.', node: <Demo values={{ content: long, position: 'end', width: 200 }} /> },
        },
      ]}
      tips={['Toda informação cortada precisa continuar acessível.', 'Só vale a pena com pelo menos três caracteres visíveis.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Truncate'],
      body: jsx('Truncate', [
        { text: `content=${attr(v.content)}`, key: 'content' },
        v.position !== 'end' && { text: `position="${v.position}"`, key: 'position' },
        !!v.byChars && { text: `maxCharsDisplayed={${v.maxChars}}`, key: 'maxChars' },
        !v.byChars && v.position === 'middle' && { text: 'trailingNumChars={8}', key: 'position' },
      ]),
    }),
  props: propTable<TruncateProps>()([
    { name: 'content', type: 'string', default: '—', description: 'Texto completo.' },
    { name: 'position', type: "'start' | 'middle' | 'end'", default: "'end'", description: 'Onde entram as reticências.' },
    { name: 'trailingNumChars', type: 'number', default: '7', description: 'Caracteres finais mantidos no corte do meio.' },
    { name: 'maxCharsDisplayed', type: 'number', default: '—', description: 'Corta por contagem, e não pela largura.' },
    { name: 'tooltipPosition', type: "'top' | 'bottom' | 'left' | 'right' …", default: "'top'", description: 'Lado da dica.' },
    { name: 'href', type: 'string', default: '—', description: 'Vira link.' },
  ]),
}

export default doc
