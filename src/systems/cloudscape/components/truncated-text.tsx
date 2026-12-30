import TruncatedText, { type TruncatedTextProps } from '@cloudscape-design/components/truncated-text'
import { propTable } from '../../code'
import { bool, range, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on } from '../kit'

function Demo({ values }: { values: Values }) {
  return (
    <div style={{ width: Number(values.width) || 220, maxWidth: '100%' }}>
      <TruncatedText tooltipText={values.tooltip ? 'Texto completo do nome do arquivo.' : undefined}>{String(values.text)}</TruncatedText>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('text', 'Texto', 'relatorio-mensal-de-uso-das-filas-de-producao.csv', { prop: 'children' }),
    range('width', 'Largura disponível (px)', 220, [120, 420, 20], { prop: false }),
    bool('tooltip', 'Dica com texto próprio', false, { prop: 'tooltipText' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Texto de <b>uma linha</b> que ganha reticências quando não cabe, com o conteúdo completo numa dica.
        </>
      }
      sections={[
        {
          title: 'Quando cortar',
          good: { caption: 'Um nome longo numa área que a pessoa não redimensiona.', node: <Demo values={{ text: 'relatorio-mensal-de-uso-das-filas.csv' }} /> },
          bad: { caption: 'Cortar uma mensagem importante esconde o essencial.', node: <Demo values={{ text: 'A exclusão desta fila não pode ser desfeita.' }} /> },
        },
      ]}
      tips={['Se o texto puder quebrar em duas linhas, deixe quebrar.', 'Com links ou botões dentro, passe `tooltipText` só com o texto.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['TruncatedText'],
      body: [
        '<TruncatedText',
        on('tooltip', v.tooltip, '  tooltipText="Texto completo do nome do arquivo."'),
        '>',
        `  {${JSON.stringify(v.text)}}`,
        '</TruncatedText>',
      ],
    }),
  props: propTable<TruncatedTextProps>()([
    { name: 'children', type: 'ReactNode', default: '—', description: 'O texto.' },
    { name: 'tooltipText', type: 'string', default: '—', description: 'Texto da dica.' },
  ]),
}

export default doc
