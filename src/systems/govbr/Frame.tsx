import '@fontsource/raleway/latin-300.css'
import '@fontsource/raleway/latin-400.css'
import '@fontsource/raleway/latin-500.css'
import '@fontsource/raleway/latin-600.css'
import '@fontsource/raleway/latin-700.css'
import '@fontsource/raleway/latin-800.css'
// Só as classes de ícone que o GOV.BR usa; as marcas de outras empresas (brands) ficam de fora.
import '@fortawesome/fontawesome-free/css/fontawesome.min.css'
import '@fortawesome/fontawesome-free/css/solid.min.css'
import '@fortawesome/fontawesome-free/css/regular.min.css'
import '@govbr-ds/core/dist/core.css'
import type { ReactNode } from 'react'
import { GovContext, themeClass } from './context'
import './govbr.css'

export default function GovbrFrame({ dark, children }: { dark: boolean; children: ReactNode }) {
  return (
    <GovContext.Provider value={dark}>
      <div className={themeClass(dark)}>
        <div className="stage-frame">{children}</div>
      </div>
    </GovContext.Provider>
  )
}
