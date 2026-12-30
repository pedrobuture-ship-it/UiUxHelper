import { createContext, useContext } from 'react'

/** Tema do preview, para o que precisa saber se está claro ou escuro (páginas e demonstrações). */
export const SpectrumContext = createContext(true)

export const useDark = () => useContext(SpectrumContext)
