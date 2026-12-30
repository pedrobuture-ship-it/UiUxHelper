import type { AnnotationContextProps } from '@cloudscape-design/components/annotation-context'
import type { TutorialPanelProps } from '@cloudscape-design/components/tutorial-panel'

/** Um tutorial inventado, com os textos em português que as duas peças pedem. */
export const tutorial = (completed = false): TutorialPanelProps.Tutorial => ({
  title: 'Criar sua primeira fila',
  description: 'Dois passos para começar a receber mensagens.',
  completedScreenDescription: 'A fila está pronta para receber mensagens.',
  completed,
  tasks: [
    {
      title: 'Criar a fila',
      steps: [
        { title: 'Comece a criação', content: 'O botão Criar fila abre o formulário.', hotspotId: 'criar' },
        { title: 'Confira a lista', content: 'A fila nova aparece junto das outras.', hotspotId: 'lista' },
      ],
    },
  ],
})

export const tutorialStrings: TutorialPanelProps.I18nStrings = {
  tutorialListTitle: 'Tutoriais',
  tutorialListDescription: 'Aprenda as tarefas passo a passo.',
  startTutorialButtonText: 'Começar',
  restartTutorialButtonText: 'Recomeçar',
  dismissTutorialButtonText: 'Fechar tutorial',
  completionScreenTitle: 'Tutorial concluído',
  tutorialCompletedText: 'Concluído',
  learnMoreLinkText: 'Saiba mais',
  feedbackLinkText: 'Enviar opinião',
  labelExitTutorial: 'Sair do tutorial',
  labelLearnMoreExternalIcon: '(abre em nova aba)',
  taskTitle: (i, title) => `Tarefa ${i + 1}: ${title}`,
  stepTitle: (i, title) => `Passo ${i + 1}: ${title}`,
  labelTotalSteps: (total) => `${total} passos no total`,
}

export const annotationStrings: AnnotationContextProps.I18nStrings = {
  nextButtonText: 'Próximo',
  previousButtonText: 'Anterior',
  finishButtonText: 'Concluir',
  labelDismissAnnotation: 'Fechar dica',
  labelHotspot: (open, i, total) => `${open ? 'Fechar' : 'Abrir'} dica do passo ${i + 1} de ${total}`,
  stepCounterText: (i, total) => `Passo ${i + 1} de ${total}`,
  taskTitle: (i, title) => `Tarefa ${i + 1}: ${title}`,
}
