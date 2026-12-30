import '@patternfly/react-core/dist/styles/base.css'
import '@patternfly/patternfly/patternfly-charts.css'
import { useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useOverlayHost } from '../overlay'
import { DarkContext, PortalContext, themeClass } from './context'
import './patternfly.css'

export default function PatternflyFrame({ dark, children }: { dark: boolean; children: ReactNode }) {
  const host = useOverlayHost()
  const [portal, setPortal] = useState<HTMLDivElement | null>(null)
  return (
    <DarkContext.Provider value={dark}>
    <PortalContext.Provider value={portal}>
      <div className={themeClass(dark)}>
        <div className="stage-frame">{children}</div>
      </div>
      {host && createPortal(<div className={`${themeClass(dark)} ptf-portal`} ref={setPortal} />, host)}
    </PortalContext.Provider>
    </DarkContext.Provider>
  )
}
