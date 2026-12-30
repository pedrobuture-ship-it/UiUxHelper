import AnnotationContext, { type AnnotationContextProps } from '@cloudscape-design/components/annotation-context'
import { propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { Guided } from '../guided'
import { example, on, useStateImport } from '../kit'

const doc: ComponentDoc = {
  controls: [bool('started', 'Tutorial em andamento', true, { prop: 'currentTutorial' })],
  Preview: ({ values }) => (
    <div className="cs-field">
      <Guided key={String(values.started)} started={values.started as boolean} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Camada invisível que acompanha um <b>tutorial em andamento</b>: sabe o passo atual e desenha as dicas sobre os
          Hotspots. Só faz sentido com o Tutorial panel.
        </>
      }
      sections={[
        {
          title: 'Uso das dicas',
          good: { caption: 'Dicas que ensinam uma tarefa, um passo de cada vez.', node: <Guided /> },
          bad: { caption: 'Para explicar um termo, use o Help panel ou um link "Info".', node: <Guided started={false} /> },
        },
      ]}
      tips={['Deixe sempre como sair do tutorial.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['AnnotationContext', 'Hotspot', 'Button'],
      extraImports: [useStateImport, "import type { TutorialPanelProps } from '@cloudscape-design/components/tutorial-panel'"],
      setup: [
        'const tutorial: TutorialPanelProps.Tutorial = {',
        "  title: 'Criar fila', description: 'Um passo.', completedScreenDescription: 'Pronto.', completed: false,",
        "  tasks: [{ title: 'Criar', steps: [{ title: 'Comece', content: 'Abra o formulário.', hotspotId: 'criar' }] }],",
        '}',
        v.started
          ? { key: 'started', text: 'const [current, setCurrent] = useState<TutorialPanelProps.Tutorial | null>(tutorial)' }
          : 'const [current, setCurrent] = useState<TutorialPanelProps.Tutorial | null>(null)',
      ],
      body: [
        '<AnnotationContext',
        '  currentTutorial={current}',
        '  onStartTutorial={({ detail }) => setCurrent(detail.tutorial)}',
        '  onExitTutorial={() => setCurrent(null)}',
        '  i18nStrings={{',
        "    nextButtonText: 'Próximo', previousButtonText: 'Anterior', finishButtonText: 'Concluir', labelDismissAnnotation: 'Fechar',",
        "    labelHotspot: (open) => (open ? 'Fechar dica' : 'Abrir dica'),",
        '    stepCounterText: (i, total) => `Passo ${i + 1} de ${total}`,',
        '    taskTitle: (i, title) => `Tarefa ${i + 1}: ${title}`,',
        '  }}',
        '>',
        '  <Hotspot hotspotId="criar">',
        '    <Button>Criar fila</Button>',
        '  </Hotspot>',
        '</AnnotationContext>',
      ],
    }),
  props: propTable<AnnotationContextProps>()([
    { name: 'currentTutorial', type: 'Tutorial | null', default: '—', description: 'Tutorial em andamento.' },
    { name: 'onStartTutorial', type: '({ detail: { tutorial } }) => void', default: '—', description: 'A pessoa começou.' },
    { name: 'onExitTutorial', type: '({ detail: { tutorial } }) => void', default: '—', description: 'A pessoa saiu.' },
    { name: 'onFinish', type: '() => void', default: '—', description: 'Chegou ao fim.' },
    { name: 'onStepChange', type: '({ detail: { step, reason } }) => void', default: '—', description: 'Mudou de passo.' },
    { name: 'i18nStrings', type: 'AnnotationContextProps.I18nStrings', default: '—', description: 'Textos das dicas.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'A aplicação com os Hotspots.' },
  ]),
}

export default doc
