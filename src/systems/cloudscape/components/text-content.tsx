import TextContent, { type TextContentProps } from '@cloudscape-design/components/text-content'
import { propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { NoNavigation } from '../demo'
import { example, on } from '../kit'

function Demo({ values }: { values: Values }) {
  return (
    <NoNavigation className="cs-field">
      <TextContent>
        {values.heading ? <h2>Retenção de mensagens</h2> : null}
        <p>
          Cada mensagem fica guardada por um prazo. Depois dele, é <strong>apagada</strong>
          {values.link ? (
            <>
              . Veja o <a href="#">guia de filas</a>
            </>
          ) : null}
          .
        </p>
        {values.list ? (
          <ul>
            <li>Mínimo de 1 minuto.</li>
            <li>Máximo de 14 dias.</li>
          </ul>
        ) : null}
        {values.code ? (
          <p>
            Ajuste com <code>retention</code>.
          </p>
        ) : null}
      </TextContent>
    </NoNavigation>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('heading', 'Título', true, { prop: false }),
    bool('list', 'Lista', true, { prop: false }),
    bool('link', 'Link', false, { prop: false }),
    bool('code', 'Trecho de código', false, { prop: false }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Aplica a <b>tipografia do sistema</b> a um bloco de HTML comum: títulos, parágrafos, listas e links.
        </>
      }
      sections={[
        {
          title: 'Texto corrido',
          good: { caption: 'Título e parágrafos curtos.', node: <Demo values={{ heading: true, list: true }} /> },
          bad: { caption: 'Parágrafo sem título nem lista cansa.', node: <Demo values={{}} /> },
        },
      ]}
      tips={['Serve para conteúdo; para alinhar ou espaçar elementos, use Box e Space between.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['TextContent'],
      body: [
        '<TextContent>',
        on('heading', v.heading, '  <h2>Retenção de mensagens</h2>'),
        '  <p>Cada mensagem fica guardada por um prazo.</p>',
        on('list', v.list, '  <ul>'),
        on('list', v.list, '    <li>Mínimo de 1 minuto.</li>'),
        on('list', v.list, '    <li>Máximo de 14 dias.</li>'),
        on('list', v.list, '  </ul>'),
        on('link', v.link, '  <p>Veja o <a href="/ajuda/filas">guia de filas</a>.</p>'),
        on('code', v.code, '  <p>Ajuste com <code>retention</code>.</p>'),
        '</TextContent>',
      ],
    }),
  props: propTable<TextContentProps>()([{ name: 'children', type: 'ReactNode', default: '—', description: 'HTML comum.' }]),
}

export default doc
