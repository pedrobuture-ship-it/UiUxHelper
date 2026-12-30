import { useState } from 'react'
import {
  AddIcon, CalendarIcon, CheckIcon, ChevronRightIcon, CloseIcon, DeleteIcon, DownloadIcon, EditIcon, ErrorCircleIcon, FilterIcon,
  HelpCircleIcon, HomeIcon, InfoCircleIcon, NotificationIcon, PrintIcon, SearchIcon, SettingIcon, ShareIcon, UploadIcon, UserIcon,
} from 'tdesign-icons-react'
import { Cards, Copy, Points, Range, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

const icons = {
  AddIcon, SearchIcon, HomeIcon, SettingIcon, UserIcon, EditIcon, DeleteIcon, DownloadIcon, UploadIcon, NotificationIcon,
  CalendarIcon, FilterIcon, PrintIcon, ShareIcon, CheckIcon, CloseIcon, ChevronRightIcon, HelpCircleIcon, InfoCircleIcon, ErrorCircleIcon,
}

function Page() {
  const [size, setSize] = useState(20)

  return (
    <>
      <p>
        Os ícones do TDesign são <b>de linha</b>, pensados para sistemas de gestão. O guia resume a criação em três ideias:
        simplicidade, precisão e moderação.
      </p>

      <Section title="Exemplos">
        <p>Clique para copiar a importação.</p>
        <Range label="Tamanho" value={size} min={16} max={48} step={4} unit="px" onChange={setSize} />
        <div className="icons">
          {Object.entries(icons).map(([name, Icon]) => (
            <Copy key={name} text={`import { ${name} } from 'tdesign-icons-react'`}>
              <Icon size={`${size}px`} aria-hidden="true" />
              <code>{name}</code>
            </Copy>
          ))}
        </div>
      </Section>

      <Section title="Como são desenhados">
        <Table
          head={['Regra', 'Valor']}
          rows={[
            ['Grade de desenho', '24×24px, entregue em 16×16px'],
            ['Área útil', '20×20px no centro, com exceções para equilibrar o peso'],
            ['Traço', '2px, ajustável no site de ícones'],
            ['Ângulos', '45° ou múltiplos de 15°'],
            ['Aberturas', 'até 2px, em passos de 0,5px'],
          ]}
        />
      </Section>

      <Section title="Decorativo ou com sentido">
        <Cards
          items={[
            { title: 'Decorativo', text: 'Só reforça o texto ao lado. Esconda do leitor de tela com aria-hidden.' },
            { title: 'Com sentido', text: 'Carrega o significado sozinho, como num botão sem texto. Precisa de rótulo (aria-label).' },
          ]}
        />
      </Section>

      <Section title="Atenção">
        <Points
          items={[
            'Importe cada ícone pelo nome. O componente genérico (Icon com name) baixa o desenho de um servidor externo, e este site não o usa.',
            'A coleção tem logotipos de empresas; eles não são mostrados aqui.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://tdesign.tencent.com/design/icon' }

export default page
