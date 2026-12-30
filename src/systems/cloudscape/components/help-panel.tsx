import HelpPanel, { type HelpPanelProps } from '@cloudscape-design/components/help-panel'
import Link from '@cloudscape-design/components/link'
import Icon from '@cloudscape-design/components/icon'
import { propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { NoNavigation } from '../demo'
import { example, on } from '../kit'

function Demo({ values }: { values: Values }) {
  return (
    <NoNavigation className="cs-field">
      <HelpPanel
        header={<h2>Retenção</h2>}
        loading={values.loading as boolean}
        footer={
          values.footer ? (
            <>
              <h3>
                Saiba mais <Icon name="external" />
              </h3>
              <ul>
                <li>
                  <Link href="#">Guia de filas</Link>
                </li>
              </ul>
            </>
          ) : undefined
        }
      >
        <p>Por quanto tempo uma mensagem não lida fica guardada.</p>
        {values.sections ? (
          <>
            <h3>Como escolher</h3>
            <p>Use um prazo maior que a mais longa parada prevista dos consumidores.</p>
          </>
        ) : null}
      </HelpPanel>
    </NoNavigation>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('sections', 'Subseção', true, { prop: false }),
    bool('footer', 'Links no rodapé', true, { prop: 'footer' }),
    bool('loading', 'Carregando'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          A ajuda sobre um termo, campo ou página, aberta ao lado por um link <b>"Info"</b>. Não ensina tarefas passo a passo
          nem mostra dados do item.
        </>
      }
      sections={[
        {
          title: 'Título',
          good: { caption: 'O mesmo nome do que a pessoa estava lendo.', node: <HelpPanel header={<h2>Retenção</h2>}>Prazo em que a mensagem fica guardada.</HelpPanel> },
          bad: { caption: 'Título genérico não confirma sobre o que é.', node: <HelpPanel header={<h2>Ajuda</h2>}>Prazo em que a mensagem fica guardada.</HelpPanel> },
        },
      ]}
      tips={['Deixe fechado por padrão e guarde a escolha da pessoa.', 'Um só h2 por painel.', 'Não abra o painel de dentro de um modal.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['HelpPanel', ...(v.footer ? ['Link'] : [])],
      body: [
        '<HelpPanel',
        '  header={<h2>Retenção</h2>}',
        on('loading', v.loading, '  loading'),
        on('footer', v.footer, '  footer={<Link href="/ajuda/filas">Guia de filas</Link>}'),
        '>',
        '  <p>Por quanto tempo uma mensagem não lida fica guardada.</p>',
        on('sections', v.sections, '  <h3>Como escolher</h3>'),
        on('sections', v.sections, '  <p>Use um prazo maior que a maior parada prevista.</p>'),
        '</HelpPanel>',
      ],
    }),
  props: propTable<HelpPanelProps>()([
    { name: 'header', type: 'ReactNode', default: '—', description: 'Título, com um h2.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Texto da ajuda.' },
    { name: 'footer', type: 'ReactNode', default: '—', description: 'Links para saber mais.' },
    { name: 'loading', type: 'boolean', default: '—', description: 'Carregando.' },
    { name: 'loadingText', type: 'string', default: '—', description: 'Texto durante a carga.' },
  ]),
}

export default doc
