import '@fontsource/ibm-plex-mono/latin-400.css'
import '@fontsource/ibm-plex-sans/latin-300.css'
import '@fontsource/ibm-plex-sans/latin-400.css'
import '@fontsource/ibm-plex-sans/latin-600.css'
import { useState, type ReactNode } from 'react'
import './carbon.scss'
import './portal.scss'
import { CarbonContext, themeClass } from './context'

export default function CarbonFrame({ dark, children }: { dark: boolean; children: ReactNode }) {
  const [root, setRoot] = useState<HTMLElement | null>(null)
  return (
    <CarbonContext.Provider value={{ dark, root }}>
      <div className="cb">
        <div ref={setRoot} data-floating-menu-container className={`${themeClass(dark)} stage-frame`}>
          {children}
        </div>
      </div>
    </CarbonContext.Provider>
  )
}
