import Icon, { type IconProps } from '@cloudscape-design/components/icon'
import { useState } from 'react'
import { Copy, Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'

const names: IconProps.Name[] = [
  'add-plus', 'anchor-link', 'angle-left-double', 'angle-left', 'angle-right-double', 'angle-right', 'angle-up', 'angle-down',
  'announcement', 'arrow-left', 'arrow-right', 'arrow-up', 'arrow-down', 'at-symbol', 'audio-full', 'audio-half',
  'audio-off', 'backward-10-seconds', 'bar-chart', 'bug', 'call', 'calendar', 'caret-down-filled', 'caret-down',
  'caret-left-filled', 'caret-right-filled', 'caret-up-filled', 'caret-up', 'check', 'contact', 'close', 'closed-caption',
  'closed-caption-unavailable', 'copy', 'command-prompt', 'convert-code', 'delete-marker', 'dot', 'download', 'drag-indicator',
  'edit', 'edit-gen-ai', 'ellipsis', 'envelope', 'exit-full-screen', 'expand', 'external', 'eye',
  'face-happy', 'face-happy-filled', 'face-neutral', 'face-neutral-filled', 'face-sad', 'face-sad-filled', 'file-open', 'file',
  'filter', 'flag', 'folder-open', 'folder', 'forward-10-seconds', 'full-screen', 'gen-ai', 'gen-ai-token',
  'globe', 'grid-view', 'group-active', 'group', 'heart', 'heart-filled', 'history', 'insert-row',
  'internal-link', 'key', 'keyboard', 'light-dark', 'list-view', 'location-pin', 'lock-private', 'map',
  'menu', 'microphone', 'microphone-off', 'mini-player', 'multiscreen', 'notification', 'pause', 'pie-chart',
  'play', 'receipt', 'redo', 'refresh', 'remove', 'resize-area', 'script', 'search',
  'search-gen-ai', 'security', 'settings', 'send', 'share', 'shrink', 'sign-out', 'side-bar',
  'slash', 'slash-divider', 'sliders', 'star-filled', 'star-half', 'star', 'status-in-progress', 'status-info',
  'status-negative', 'status-not-started', 'status-pending', 'status-positive', 'status-stopped', 'status-warning', 'stop-circle', 'subtract-minus',
  'suggestions', 'suggestions-gen-ai', 'support', 'thumbs-down-filled', 'thumbs-down', 'thumbs-up-filled', 'thumbs-up', 'ticket',
  'transcript', 'treeview-collapse', 'treeview-expand', 'undo', 'unlocked', 'upload-download', 'upload', 'user-profile-active',
  'user-profile', 'video-off', 'video-on', 'video-unavailable', 'video-camera-off', 'video-camera-on', 'video-camera-unavailable', 'view-full',
  'view-horizontal', 'view-vertical', 'view-vertical-start', 'zoom-in', 'zoom-out', 'zoom-to-fit',
]

const sizes = [
  ['normal', '16 × 16px', 'Junto do texto e em botões.'],
  ['medium', '20 × 20px', 'Ao lado de títulos médios.'],
  ['big', '32 × 32px', 'Destaques.'],
  ['large', '48 × 48px', 'Ilustrar um bloco.'],
] as const

function Page() {
  const [size, setSize] = useState<'normal' | 'medium' | 'big' | 'large'>('normal')
  const [query, setQuery] = useState('')
  const found = names.filter((n) => n.includes(query.trim().toLowerCase()))

  return (
    <>
      <p>
        Os ícones representam <b>ações, estados e símbolos</b>, com desenho simples e reconhecível. Vêm embutidos nos
        componentes e respeitam as cores do tema.
      </p>

      <Section title="Tamanhos">
        <Table head={['Tamanho', 'Medida', 'Uso']} rows={sizes.map(([name, px, use]) => [<code>{name}</code>, px, use])} />
      </Section>

      <Section title="Os ícones embutidos">
        <Segmented label="Tamanho" value={size} options={['normal', 'medium', 'big', 'large']} onChange={setSize} />
        <label className="control">
          Filtrar pelo nome
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="arrow, status…" />
        </label>
        <p>{found.length} ícones. Clique para copiar o nome.</p>
        <div className="icons">
          {found.map((name) => (
            <Copy key={name} text={name}>
              <Icon name={name} size={size} />
              <code>{name}</code>
            </Copy>
          ))}
        </div>
      </Section>

      <Section title="Cuidados">
        <Points
          items={[
            'Use para apoiar o sentido, não para enfeitar.',
            'Cada ícone sempre com o mesmo significado.',
            'Ícone sozinho precisa de texto alternativo.',
            'Desenhos próprios entram pelo Icon provider ou pela propriedade svg.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://cloudscape.design/foundation/visual-foundation/iconography/' }

export default page
