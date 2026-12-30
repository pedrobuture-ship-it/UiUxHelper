import lemure from '../assets/lemure.png'

// Ícones próprios, no espírito do Breeze.
export const FolderIcon = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <path d="M5 9a2 2 0 0 1 2-2h11l5 5h18a2 2 0 0 1 2 2v6H5z" fill="#2a7fb8" />
    <rect x="5" y="15" width="38" height="26" rx="2" fill="#3daee9" />
    <path d="M5 37h38v2a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z" fill="#2f95ce" />
  </svg>
)

export const ComponentIcon = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <rect x="5" y="7" width="38" height="34" rx="3" fill="#eff0f1" />
    <path d="M5 10a3 3 0 0 1 3-3h32a3 3 0 0 1 3 3v5H5z" fill="#4d5258" />
    <circle cx="37" cy="11" r="2" fill="#da4453" />
    <rect x="11" y="23" width="26" height="11" rx="2" fill="#3daee9" />
    <rect x="17" y="27.5" width="14" height="2" rx="1" fill="#fff" />
  </svg>
)

export const LauncherIcon = () => <img src={lemure} alt="" draggable={false} />
