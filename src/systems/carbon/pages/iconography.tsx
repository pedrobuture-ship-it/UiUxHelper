import { Button } from '@carbon/react'
import { Add, Calendar, Chat, CheckmarkFilled, Download, Edit, ErrorFilled, Filter, Information, Notification, Search, Settings, TrashCan, Upload, User, WarningAltFilled } from '@carbon/icons-react'
import { useState } from 'react'
import { Copy, Points, Section, Segmented } from '../../page'
import type { PageDoc } from '../../types'
import { Compare } from '../../usage'

const icons = { Add, Calendar, Chat, CheckmarkFilled, Download, Edit, ErrorFilled, Filter, Information, Notification, Search, Settings, TrashCan, Upload, User, WarningAltFilled }

function Page() {
  const [size, setSize] = useState('20')

  return (
    <>
      <p>Ícones representam ideias, objetos e ações. São sempre de uma cor só, sólida, e desenhados sobre a mesma grade.</p>

      <Section title="Tamanhos">
        <p>Clique num ícone para copiar o import.</p>
        <Segmented label="Tamanho" value={size} options={['16', '20', '24', '32']} onChange={setSize} />
        <div className="colors">
          {Object.entries(icons).map(([name, Icon]) => (
            <Copy key={name} text={`import { ${name} } from '@carbon/icons-react'`} className="color">
              <Icon size={Number(size)} aria-hidden />
              <code>{name}</code>
            </Copy>
          ))}
        </div>
        <p>16px é o padrão dos componentes. 16 e 20 equilibram com texto de 14 e 16px; 24 e 32 para destaques.</p>
      </Section>

      <Section title="Uso">
        <Points
          items={[
            'Mantenha o mesmo tamanho no produto todo.',
            'Alvo de toque de pelo menos 44px, mesmo com ícone pequeno.',
            'Contraste igual ao do texto: 4,5 : 1.',
            'Ao lado de texto, alinhe pelo centro.',
            'Ícone sozinho precisa de nome acessível.',
          ]}
        />
        <Compare
          good={{ caption: 'Botão de ícone com descrição e dica.', node: <Button hasIconOnly renderIcon={TrashCan} iconDescription="Excluir" kind="ghost" /> }}
          bad={{ caption: 'Ícone clicável minúsculo, sem nome.', node: <TrashCan size={16} style={{ cursor: 'pointer' }} /> }}
        />
      </Section>

      <Section title="Pictogramas">
        <p>
          São desenhos maiores (a partir de 48px) para apresentações e divulgação, não para botões. Há os produtivos,
          simples, e os expressivos, com gradientes e profundidade, para momentos de destaque.
        </p>
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.carbondesignsystem.com/building-blocks/foundations/icons' }
export default page
