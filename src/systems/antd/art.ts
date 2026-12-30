// Imagens de exemplo desenhadas aqui mesmo (SVG em data:), sem nada baixado de fora.
const svg = (body: string) => `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200">${body}</svg>`)}`

export const landscape = (sky: string, hill: string, sun: string) =>
  svg(`<rect width="320" height="200" fill="${sky}"/><circle cx="240" cy="60" r="26" fill="${sun}"/><path d="M0 150 L80 80 L150 140 L210 105 L320 170 V200 H0 Z" fill="${hill}"/><path d="M0 175 Q90 140 180 170 T320 165 V200 H0 Z" fill="#1f2937" opacity=".35"/>`)

export const photos = [
  { src: landscape('#bfdbfe', '#15803d', '#fde047'), alt: 'Morros verdes com sol' },
  { src: landscape('#fed7aa', '#7c2d12', '#f97316'), alt: 'Entardecer nas colinas' },
  { src: landscape('#1e3a5f', '#334155', '#f8fafc'), alt: 'Noite com lua' },
]

export const avatarArt = svg('<rect width="320" height="200" fill="#0f766e"/><circle cx="160" cy="80" r="42" fill="#ccfbf1"/><path d="M80 200 q10 -70 80 -70 t80 70 Z" fill="#ccfbf1"/>')
