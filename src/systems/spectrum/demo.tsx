import type { ReactNode } from 'react'

/** Demonstração dentro de uma página: os estilos do site não valem sobre os componentes (ver spectrum.css). */
export function Live({ children, className = 'row' }: { children: ReactNode; className?: string }) {
  return <div className={`sp-live ${className}`}>{children}</div>
}

const palettes = [
  ['#2b4f9e', '#7fb2e5'],
  ['#8a3b62', '#f0a58f'],
  ['#1f6f5b', '#c9e08a'],
  ['#6b4aa8', '#f2c4de'],
  ['#9a5a1e', '#f5d77a'],
  ['#31555e', '#9ad6cf'],
]

/** Figura própria, gerada aqui mesmo: os exemplos não baixam imagens de fora. */
export function art(i: number, initials = '') {
  const [a, b] = palettes[i % palettes.length]
  const mark = initials
    ? `<text x="100" y="124" font-family="sans-serif" font-size="68" font-weight="700" text-anchor="middle" fill="#fff">${initials}</text>`
    : `<circle cx="${60 + ((i * 37) % 80)}" cy="62" r="26" fill="#fff" opacity=".8"/><path d="M0 170 L70 ${90 + ((i * 13) % 30)} L120 150 L160 110 L200 150 V200 H0Z" fill="${a}" opacity=".85"/>`
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="600" height="600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="200" height="200" fill="url(#g)"/>${mark}</svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}
