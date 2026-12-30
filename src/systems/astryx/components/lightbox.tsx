import { useState } from 'react'
import { Lightbox, type LightboxProps } from '@astryxdesign/core/Lightbox'
import { Thumbnail } from '@astryxdesign/core/Thumbnail'
import { flag, jsx, line, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { picture } from '../data'
import { example, useStateImport } from '../kit'

const photos = [
  { src: picture('#8ecbff', '#2f5d8c'), alt: 'Desenho de uma serra azul', caption: 'Serra de manhã' },
  { src: picture('#ffd0a8', '#8c4a2f'), alt: 'Desenho de uma serra ao entardecer', caption: 'Fim de tarde' },
]

function Demo({ values }: { values: Values }) {
  const [index, setIndex] = useState<number | null>(null)
  const media = values.gallery ? photos : photos[0]!
  return (
    <>
      <div style={{ display: 'flex', gap: 8 }}>
        {(values.gallery ? photos : [photos[0]!]).map((p, i) => (
          <Thumbnail key={p.caption} src={p.src} alt={p.alt} label={p.caption} onClick={() => setIndex(i)} />
        ))}
      </div>
      <Lightbox
        isOpen={index !== null}
        onOpenChange={(open) => !open && setIndex(null)}
        media={values.caption ? media : Array.isArray(media) ? media.map(({ src, alt }) => ({ src, alt })) : { src: media.src, alt: media.alt }}
        index={index ?? 0}
        onIndexChange={setIndex}
        hasZoom={values.hasZoom as boolean}
      />
    </>
  )
}

const doc: ComponentDoc = {
  controls: [bool('gallery', 'Galeria', true, { prop: 'media[]' }), bool('caption', 'Legendas', true, { prop: 'media.caption' }), bool('hasZoom', 'Zoom')],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Lightbox mostra <b>foto ou vídeo em tela cheia</b>, um de cada vez, com setas na galeria.</>}
      sections={[
        {
          title: 'Só mídia',
          good: { caption: 'Ampliar a foto do produto.', node: <Thumbnail src={picture('#9fd3c7', '#35736a')} alt="Foto do produto" label="produto.png" /> },
          bad: { caption: 'Formulários e textos pedem Dialog.', node: <div>tela cheia com um formulário</div> },
        },
      ]}
      tips={['Sempre escreva o alt.', 'Zoom só vale para imagem grande de verdade.', 'Abre por cima de tudo; Esc fecha.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Lightbox'],
      extraImports: [
        useStateImport,
        '',
        line(v.gallery ? `const fotos = [{ src: '/1.jpg', alt: 'Serra'${v.caption ? ", caption: 'Manhã'" : ''} }, { src: '/2.jpg', alt: 'Praia' }]` : `const foto = { src: '/1.jpg', alt: 'Serra'${v.caption ? ", caption: 'Manhã'" : ''} }`, v.caption ? 'caption' : 'gallery'),
      ],
      setup: ['const [isOpen, setOpen] = useState(false)', !!v.gallery && line('const [index, setIndex] = useState(0)', 'gallery'), ''],
      body: [
        line('<>'),
        line('  <button onClick={() => setOpen(true)}>Ampliar</button>'),
        ...jsx('Lightbox', [
          line('isOpen={isOpen}'),
          line('onOpenChange={setOpen}'),
          line(v.gallery ? 'media={fotos}' : 'media={foto}', 'gallery'),
          !!v.gallery && line('index={index}', 'gallery'),
          !!v.gallery && line('onIndexChange={setIndex}', 'gallery'),
          flag('hasZoom', v.hasZoom),
        ]).map((l) => ({ ...l, text: `  ${l.text}` })),
        line('</>'),
      ],
    }),
  props: propTable<LightboxProps>()([
    { name: 'isOpen', type: 'boolean', default: '—', description: 'Aberto.' },
    { name: 'onOpenChange', type: '(isOpen) => void', default: '—', description: 'Fechar.' },
    { name: 'media', type: '{ src, alt, caption?, type? } | []', default: '—', description: 'Um item ou galeria.' },
    { name: 'index', type: 'number', default: '—', description: 'Item atual.' },
    { name: 'onIndexChange', type: '(index) => void', default: '—', description: 'Troca de item.' },
    { name: 'defaultIndex', type: 'number', default: '0', description: 'Item inicial.' },
    { name: 'hasZoom', type: 'boolean', default: 'false', description: 'Ampliar com pinça ou duplo clique.' },
    { name: 'hasAutoPlay', type: 'boolean', default: 'false', description: 'Toca o vídeo sozinho.' },
  ]),
}

export default doc
