import { Icon, type IconName } from '@astryxdesign/core/Icon'
import { useState } from 'react'
import { Copy, Points, Section, Segmented, Snippet } from '../../page'
import type { PageDoc } from '../../types'

const names: IconName[] = [
  'close', 'chevronDown', 'chevronLeft', 'chevronRight', 'chevronsLeft', 'chevronsRight', 'check', 'checkDouble', 'success', 'error', 'warning', 'info',
  'calendar', 'clock', 'externalLink', 'menu', 'moreHorizontal', 'search', 'upload', 'arrowUp', 'arrowDown', 'arrowsUpDown', 'funnel', 'eyeSlash',
  'viewColumns', 'copy', 'wrench', 'stop', 'microphone', 'drag',
]

type Size = 'xsm' | 'sm' | 'md' | 'lg'

function Page() {
  const [size, setSize] = useState<Size>('md')

  return (
    <>
      <p>
        O componente Icon aceita um nome com significado (fechar, buscar, erro) ou qualquer componente SVG. O tema escolhe o
        desenho de cada nome; os temas publicados usam a biblioteca Lucide.
      </p>

      <Section title="Nomes embutidos">
        <Segmented label="Tamanho" value={size} options={['xsm', 'sm', 'md', 'lg']} onChange={setSize} />
        <p>Clique para copiar.</p>
        <div className="colors">
          {names.map((n) => (
            <Copy key={n} text={`<Icon icon="${n}" />`} className="color ax-icon">
              <Icon icon={n} size={size} />
              <code>{n}</code>
            </Copy>
          ))}
        </div>
      </Section>

      <Section title="Outros ícones">
        <Snippet
          code={`import {Icon} from '@astryxdesign/core/Icon';
import {Heart} from 'lucide-react';

<Icon icon={Heart} color="error" />`}
        />
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'Prefira os nomes embutidos: acompanham o tema.',
            'Ícone sozinho com sentido precisa de nome acessível (propriedade label).',
            'Contorno é o padrão; não misture contornado e preenchido no mesmo contexto.',
            'Tamanhos pelas quatro opções, não por pixel: 12, 16, 20 e 24px na fonte padrão.',
            'Cada ícone tem um motivo para estar ali; enfeite demais atrapalha.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://astryx.atmeta.com/docs/icons' }

export default page
