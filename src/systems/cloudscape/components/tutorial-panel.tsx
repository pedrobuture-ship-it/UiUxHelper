import TutorialPanel, { type TutorialPanelProps } from '@cloudscape-design/components/tutorial-panel'
import { propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { Guided } from '../guided'
import { example, on } from '../kit'

const doc: ComponentDoc = {
  controls: [
    bool('completed', 'Tutorial já concluído', false, { prop: 'tutorials' }),
    bool('download', 'Link para baixar', false, { prop: 'downloadUrl' }),
    bool('loading', 'Carregando'),
  ],
  Preview: ({ values }) => (
    <div className="cs-field">
      <Guided key={String(values.completed)} started={false} panel completed={values.completed as boolean} download={values.download as boolean} loading={values.loading as boolean} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          O painel que reúne os <b>tutoriais práticos</b> e mostra os passos do que está em andamento, sem tirar a pessoa da
          aplicação.
        </>
      }
      sections={[
        {
          title: 'Junto da ajuda',
          good: { caption: 'Aberto quando o tutorial é novo; depois, a pessoa decide.', node: <Guided started={false} panel /> },
          bad: { caption: 'Dicas soltas, sem painel, não dizem o que há para aprender.', node: <Guided /> },
        },
      ]}
      tips={['Ofereça também um Help panel.', 'Guarde se a pessoa fechou o painel.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['TutorialPanel'],
      setup: ["const tasks = [{ title: 'Criar', steps: [{ title: 'Comece', content: 'Abra o formulário.', hotspotId: 'criar' }] }]"],
      body: [
        '<TutorialPanel',
        "  tutorials={[{ title: 'Criar fila', description: 'Um passo.', completedScreenDescription: 'Pronto.', tasks,",
        { key: 'completed', text: `    completed: ${!!v.completed} }]}` },
        on('download', v.download, '  downloadUrl="/tutorial.pdf"'),
        on('loading', v.loading, '  loading'),
        "  i18nStrings={{ tutorialListTitle: 'Tutoriais', tutorialListDescription: 'Passo a passo.', startTutorialButtonText: 'Começar', labelLearnMoreExternalIcon: '(nova aba)' }}",
        '/>',
      ],
    }),
  props: propTable<TutorialPanelProps>()([
    { name: 'tutorials', type: 'ReadonlyArray<{ title; description; tasks; completed; … }>', default: '—', description: 'Os tutoriais.' },
    { name: 'i18nStrings', type: 'TutorialPanelProps.I18nStrings', default: '—', description: 'Textos do painel.' },
    { name: 'loading', type: 'boolean', default: '—', description: 'Carregando.' },
    { name: 'downloadUrl', type: 'string', default: '—', description: 'Link para baixar o material.' },
    { name: 'onFeedbackClick', type: '({ detail: { tutorial } }) => void', default: '—', description: 'Pedido de opinião.' },
  ]),
}

export default doc
