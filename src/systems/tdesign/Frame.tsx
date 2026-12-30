// Faz os plugins (MessagePlugin, DialogPlugin…) funcionarem no React 19.
import 'tdesign-react/es/_util/react-19-adapter'
import 'tdesign-react/es/style/index.css'
import { ConfigProvider } from 'tdesign-react'
import { useMemo, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useOverlayHost } from '../overlay'
import { PortalContext, themeMode } from './context'
import ptBR from './locale'
import './tdesign.css'

export default function TdesignFrame({ dark, children }: { dark: boolean; children: ReactNode }) {
  const host = useOverlayHost()
  const [portal, setPortal] = useState<HTMLDivElement | null>(null)
  // Popup, Dialog, Drawer e ImageViewer são montados sobre a janela, e não no body.
  const config = useMemo(() => ({ ...ptBR, attach: () => portal ?? document.body }), [portal])

  return (
    <PortalContext.Provider value={portal}>
      <ConfigProvider globalConfig={config}>
        <div className="tdf" {...themeMode(dark)}>
          <div className="stage-frame">{children}</div>
        </div>
        {host && createPortal(<div className="tdf tdf-portal" {...themeMode(dark)} ref={setPortal} />, host)}
      </ConfigProvider>
    </PortalContext.Provider>
  )
}
