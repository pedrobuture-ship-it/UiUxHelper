import type { ComponentType } from 'react'
import lemure from '../assets/lemure.png'

// Ícones próprios, no espírito do Breeze.
export const FolderIcon = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <path d="M5 9a2 2 0 0 1 2-2h11l5 5h18a2 2 0 0 1 2 2v6H5z" fill="#2a7fb8" />
    <rect x="5" y="15" width="38" height="26" rx="2" fill="#3daee9" />
    <path d="M5 37h38v2a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z" fill="#2f95ce" />
  </svg>
)

/** Janelinha com o glifo do componente (ícones Fluent, MIT). */
export const ComponentIcon = ({ glyph: Glyph }: { glyph: ComponentType }) => (
  <span className="tile" aria-hidden="true">
    <Glyph />
  </span>
)

export const LauncherIcon = () => <img src={lemure} alt="" draggable={false} />
