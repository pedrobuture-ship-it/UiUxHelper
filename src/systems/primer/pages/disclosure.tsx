import { Button, IconButton, Text } from '@primer/react'
import { ChevronDownIcon, ChevronUpIcon, EllipsisIcon, FoldIcon, KebabHorizontalIcon, UnfoldIcon } from '@primer/octicons-react'
import { useState } from 'react'
import { Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  const [chevron, setChevron] = useState(false)
  const [fold, setFold] = useState(false)
  const [more, setMore] = useState(false)

  return (
    <>
      <p>
        Revelar aos poucos esconde o que nem todo mundo precisa ver. Use <b>só quando for preciso encurtar</b>, sem
        desorientar quem está lendo.
      </p>

      <Section title="Chevron: abrir um bloco">
        <Button trailingVisual={chevron ? ChevronUpIcon : ChevronDownIcon} aria-expanded={chevron} onClick={() => setChevron(!chevron)}>
          {chevron ? 'Ocultar verificações' : 'Mostrar verificações'}
        </Button>
        {chevron && <p>Build, testes e lint passaram.</p>}
      </Section>

      <Section title="Fold e unfold: trechos de um texto longo">
        <div className="row">
          <IconButton size="small" icon={fold ? FoldIcon : UnfoldIcon} aria-label={fold ? 'Recolher linhas' : 'Mostrar mais linhas'} aria-expanded={fold} onClick={() => setFold(!fold)} />
          <code>{fold ? 'const a = 1; const b = 2; const c = a + b' : 'const c = a + b'}</code>
        </div>
      </Section>

      <Section title="Reticências: texto cortado na linha">
        <Text>
          Corrige o foco do menu{more ? ' quando o usuário navega pelo teclado e fecha o submenu com Escape' : ''}{' '}
          <IconButton size="small" variant="invisible" icon={EllipsisIcon} aria-label="Ver a mensagem inteira" aria-expanded={more} onClick={() => setMore(!more)} />
        </Text>
      </Section>

      <Section title="Cada ícone tem um papel">
        <Table
          head={['Ícone', 'Uso', 'Não é para']}
          rows={[
            [<ChevronDownIcon />, 'Abrir e fechar um bloco', 'Menus ou navegação'],
            [<UnfoldIcon />, 'Expandir texto ou código', 'Textos longos ao lado do ícone'],
            [<EllipsisIcon />, 'Texto cortado dentro da linha', 'Menus'],
            [<KebabHorizontalIcon />, 'Menu de ações', 'Revelar texto'],
          ]}
        />
        <Points items={['Junte texto ao ícone sempre que der.', 'Informe o estado com aria-expanded.']} />
      </Section>
    </>
  )
}

export default { Page, source: 'https://primer.style/product/ui-patterns/progressive-disclosure/' } satisfies PageDoc
