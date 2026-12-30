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
