/** Avatar de exemplo desenhado na hora, sem buscar imagem na internet. */
export const face = (color: string, initials: string) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="${color}"/><text x="20" y="26" font-family="sans-serif" font-size="16" font-weight="600" text-anchor="middle" fill="#fff">${initials}</text></svg>`)}`

export const people = [
  { name: 'Ana', src: face('#8250df', 'AN') },
  { name: 'Bruno', src: face('#1a7f37', 'BR') },
  { name: 'Carla', src: face('#0969da', 'CA') },
  { name: 'Davi', src: face('#bc4c00', 'DA') },
  { name: 'Elisa', src: face('#bf3989', 'EL') },
]

/** Paisagem desenhada aqui mesmo, para demonstrar imagens sem depender de arquivos de terceiros. */
export const landscape = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270"><rect width="480" height="270" fill="#a9d6e5"/><circle cx="370" cy="70" r="34" fill="#ffd166"/><path d="M0 190 120 90l90 80 70-50 200 130v20H0Z" fill="#468faf"/><path d="M0 230q120-50 240-15t240-15v70H0Z" fill="#2a6f4e"/></svg>',
)}`
