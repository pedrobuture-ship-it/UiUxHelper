import { Attachment, AttachmentList, AttachmentPreview, LightboxCarousel, LightboxItem, LightboxItems, LightboxPicker, LightboxPickerItem, LightboxTrigger } from '@react-spectrum/ai'
import { Button, Image } from '@react-spectrum/s2'
import { useState, type ComponentProps } from 'react'
import { line, propTable } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { art } from '../demo'
import { example, useStateImport } from '../kit'

type Props = ComponentProps<typeof Attachment>

const files = [
  { id: 'capa', name: 'capa.png', type: 'image/png', src: art(1) },
  { id: 'praia', name: 'praia.png', type: 'image/png', src: art(5) },
  { id: 'roteiro', name: 'roteiro.pdf', type: 'application/pdf', src: '' },
]

function Demo({ v }: { v: Partial<Values> }) {
  const [items, setItems] = useState(files)
  const state = String(v.state ?? '')
  const list = (
    <AttachmentList
      aria-label="Anexos"
      items={items}
      dependencies={[v.state, v.progress, v.size, v.lightbox]}
      onRemove={v.removable ? (keys) => setItems((all) => all.filter((f) => !keys.has(f.id))) : undefined}
    >
      {(f) => (
        <Attachment
          id={f.id}
          textValue={f.name}
          size={(v.size ?? 'M') as Props['size']}
          uploadProgress={state === 'uploading' ? Number(v.progress) : undefined}
          isInvalid={state === 'invalid'}
          isDisabled={state === 'disabled'}
        >
          <AttachmentPreview mimeType={f.type} src={f.src} alt="" />
        </Attachment>
      )}
    </AttachmentList>
  )
  return (
    <div className="sp-col sp-attachments">
      {v.lightbox ? (
        <LightboxTrigger>
          {list}
          <LightboxCarousel aria-label="Ver os anexos">
            <LightboxPicker aria-label="Escolher o anexo">
              {items.map((f) => (
                <LightboxPickerItem key={f.id} id={f.id} aria-label={f.name}>
                  {f.src ? <Image src={f.src} alt="" /> : <span className="sp-thumb"><AttachmentPreview mimeType={f.type} /></span>}
                </LightboxPickerItem>
              ))}
            </LightboxPicker>
            <LightboxItems>
              {items.map((f) => (
                <LightboxItem key={f.id} id={f.id}>
                  {f.src ? <Image src={f.src} alt={f.name} /> : <span className="sp-file">{f.name}</span>}
                </LightboxItem>
              ))}
            </LightboxItems>
          </LightboxCarousel>
        </LightboxTrigger>
      ) : (
        list
      )}
      {items.length < files.length && (
        <p>
          <Button variant="secondary" size="S" onPress={() => setItems(files)}>
            Repor os anexos
          </Button>
        </p>
      )}
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('state', 'Situação', '', [['', 'Pronto'], ['uploading', 'Enviando'], ['invalid', 'Com erro'], ['disabled', 'Desativado']], { prop: 'uploadProgress' }),
    range('progress', 'Quanto já subiu', 40, [0, 99, 1], { prop: 'uploadProgress', hint: 'Só vale enquanto envia.' }),
    choice('size', 'Tamanho', 'M', [['S', 'P'], ['M', 'M'], ['L', 'G']]),
    bool('removable', 'Pode remover', true, { prop: 'onRemove' }),
    bool('lightbox', 'Ampliar ao tocar', false, { prop: false, hint: 'Envolve a lista em LightboxTrigger.' }),
  ],
  Preview: ({ values }) => <Demo key={String(values.removable)} v={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Os anexos aparecem como <b>miniaturas</b>: dentro do PromptField use PromptFieldAttachmentList; soltos, AttachmentList; numa mensagem enviada,
          AttachmentGrid.
        </>
      }
      sections={[
        {
          title: 'Erro no envio',
          good: { caption: 'Marque o arquivo que falhou e diga o motivo ao lado.', node: <span>“roteiro.pdf passa de 10 MB”</span> },
          bad: { caption: 'Sumir com o arquivo deixa a pessoa sem saber que faltou.', node: <span>o anexo desaparece</span> },
        },
      ]}
      tips={['Deixe remover antes de enviar.', 'Dê um textValue com o nome do arquivo a cada anexo.']}
    />
  ),
  code: (v) => {
    const extra = [
      ...(v.size !== 'M' ? [{ key: 'size', text: `size="${v.size}"` }] : []),
      ...(v.state === 'uploading' ? [{ key: 'progress', text: `uploadProgress={${v.progress}}` }] : []),
      ...(v.state === 'invalid' ? [{ key: 'state', text: 'isInvalid' }] : []),
      ...(v.state === 'disabled' ? [{ key: 'state', text: 'isDisabled' }] : []),
    ]
    const list = [
      line('<AttachmentList'),
      line('  aria-label="Anexos"'),
      line('  items={items}'),
      ...(v.removable ? [line('  onRemove={(keys) => setItems(items.filter((f) => !keys.has(f.id)))}', 'removable')] : []),
      line('>'),
      line('  {(f) => ('),
      line('    <Attachment'),
      line('      id={f.id}'),
      line('      textValue={f.name}'),
      ...extra.map((l) => ({ ...l, text: `      ${l.text}` })),
      line('    >'),
      line('      <AttachmentPreview mimeType={f.type} src={f.src} alt="" />'),
      line('    </Attachment>'),
      line('  )}'),
      line('</AttachmentList>'),
    ]
    return example({
      ai: ['Attachment', 'AttachmentList', 'AttachmentPreview', ...(v.lightbox ? ['LightboxCarousel', 'LightboxItem', 'LightboxItems', 'LightboxPicker', 'LightboxPickerItem', 'LightboxTrigger'] : [])],
      imports: v.lightbox ? ['Image'] : [],
      extraImports: [useStateImport],
      setup: [
        line('let [items, setItems] = useState(['),
        line("  { id: 'capa', name: 'capa.png', type: 'image/png', src: '/capa.png' },"),
        line("  { id: 'roteiro', name: 'roteiro.pdf', type: 'application/pdf', src: '' },"),
        line('])'),
      ],
      body: v.lightbox
        ? [
            line('<LightboxTrigger>', 'lightbox'),
            ...list.map((l) => ({ ...l, text: `  ${l.text}` })),
            line('  <LightboxCarousel aria-label="Ver os anexos">', 'lightbox'),
            line('    <LightboxPicker aria-label="Escolher o anexo">', 'lightbox'),
            line('      {items.map((f) => (', 'lightbox'),
            line('        <LightboxPickerItem key={f.id} id={f.id} aria-label={f.name}>', 'lightbox'),
            line('          {f.src ? <Image src={f.src} alt="" /> : <AttachmentPreview mimeType={f.type} />}', 'lightbox'),
            line('        </LightboxPickerItem>', 'lightbox'),
            line('      ))}', 'lightbox'),
            line('    </LightboxPicker>', 'lightbox'),
            line('    <LightboxItems>', 'lightbox'),
            line('      {items.map((f) => (', 'lightbox'),
            line('        <LightboxItem key={f.id} id={f.id}>', 'lightbox'),
            line('          {f.src ? <Image src={f.src} alt={f.name} /> : <span>{f.name}</span>}', 'lightbox'),
            line('        </LightboxItem>', 'lightbox'),
            line('      ))}', 'lightbox'),
            line('    </LightboxItems>', 'lightbox'),
            line('  </LightboxCarousel>', 'lightbox'),
            line('</LightboxTrigger>', 'lightbox'),
          ]
        : list,
    })
  },
  props: propTable<Props>()([
    { name: 'textValue', type: 'string', default: '—', description: 'Nome do arquivo para teclado e leitor de tela.' },
    { name: 'uploadProgress', type: 'number', default: '—', description: 'De 0 a 100; abaixo de 100 mostra o envio.' },
    { name: 'isInvalid', type: 'boolean', default: 'false', description: 'Marca o anexo com erro.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa o anexo.' },
    { name: 'size', type: "'XS' | 'S' | 'M' | 'L' | 'XL'", default: "'M'", description: 'Tamanho da miniatura.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Um AttachmentPreview (mimeType e src).' },
  ]),
}

export default doc
