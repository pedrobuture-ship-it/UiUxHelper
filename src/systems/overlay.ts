import { createContext, useContext } from 'react'

/** Elemento que cobre a janela atual; Dialog, Drawer e Toast são montados nele. */
export const OverlayHost = createContext<HTMLElement | null>(null)

export const useOverlayHost = () => useContext(OverlayHost)
