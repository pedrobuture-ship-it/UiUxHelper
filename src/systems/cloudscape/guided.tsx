import AnnotationContext from '@cloudscape-design/components/annotation-context'
import Button from '@cloudscape-design/components/button'
import Hotspot, { type HotspotProps } from '@cloudscape-design/components/hotspot'
import SpaceBetween from '@cloudscape-design/components/space-between'
import TutorialPanel, { type TutorialPanelProps } from '@cloudscape-design/components/tutorial-panel'
import { useState } from 'react'
import { annotationStrings, tutorial, tutorialStrings } from './tutorial'

/**
 * As três peças do tutorial funcionam juntas: o painel começa um tutorial, o contexto guarda o passo e os
 * hotspots marcam onde ele acontece.
 */
export function Guided({
  started = true,
  panel = false,
  side,
  direction,
  completed,
  loading,
  download,
}: {
  started?: boolean
  panel?: boolean
  side?: HotspotProps['side']
  direction?: HotspotProps['direction']
  completed?: boolean
  loading?: boolean
  download?: boolean
}) {
  const item = tutorial(completed)
  const [current, setCurrent] = useState<TutorialPanelProps.Tutorial | null>(started ? item : null)
  return (
    <AnnotationContext currentTutorial={current} i18nStrings={annotationStrings} onStartTutorial={({ detail }) => setCurrent(detail.tutorial)} onExitTutorial={() => setCurrent(null)} onFinish={() => setCurrent(null)}>
      <SpaceBetween size="l">
        <SpaceBetween direction="horizontal" size="m">
          <Hotspot hotspotId="criar" side={side} direction={direction}>
            <Button variant="primary">Criar fila</Button>
          </Hotspot>
          <Hotspot hotspotId="lista" side={side} direction={direction}>
            <Button>Ver a lista</Button>
          </Hotspot>
        </SpaceBetween>
        {panel && <TutorialPanel tutorials={[item]} i18nStrings={tutorialStrings} loading={loading} downloadUrl={download ? 'https://cloudscape.design/' : undefined} />}
        {!current && !panel && <Button onClick={() => setCurrent(item)}>Começar o tutorial</Button>}
      </SpaceBetween>
    </AnnotationContext>
  )
}
