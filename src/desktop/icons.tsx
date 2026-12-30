import type { ComponentType } from 'react'
import lagarto from '../assets/lagarto.svg'
import type { DesignSystem } from '../systems/types'

// Ícones próprios, no espírito do Breeze.
export const FolderIcon = ({ system }: { system: Pick<DesignSystem, 'color' | 'mark'> }) => (
  <svg className="folder" viewBox="0 0 48 48" aria-hidden="true">
    <path d="M5 9a2 2 0 0 1 2-2h11l5 5h18a2 2 0 0 1 2 2v6H5z" fill="#2a7fb8" />
    <rect x="5" y="15" width="38" height="26" rx="2" fill="#3daee9" />
    <path d="M5 37h38v2a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z" fill="#2f95ce" />
    <path d="M5 22h38v15H5z" fill={system.color} />
    <path d="M5 22h38v1H5z" fill="#fff" opacity=".45" />
    <text x="24" y="33.5">{system.mark}</text>
  </svg>
)

/** Janelinha com o glifo do componente (ícones Fluent, MIT). */
export const ComponentIcon = ({ glyph: Glyph }: { glyph: ComponentType }) => (
  <span className="tile" aria-hidden="true">
    <Glyph />
  </span>
)

export const LauncherIcon = () => <img src={lagarto} alt="" draggable={false} />
