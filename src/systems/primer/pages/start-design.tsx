import { LinkButton } from '@primer/react'
import { LinkExternalIcon } from '@primer/octicons-react'
import { Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  return (
    <>
      <p>
        No GitHub o Figma é a fonte de verdade do desenho. Para quem é de fora, o que há de público fica no perfil{' '}
        <b>@primer</b> na Figma Community.
      </p>
      <div className="row">
        <LinkButton href="https://www.figma.com/@primer" target="_blank" rel="noreferrer" trailingVisual={LinkExternalIcon}>
          Primer na Figma Community
        </LinkButton>
      </div>

      <Section title="Bibliotecas">
        <Table
          head={['Biblioteca', 'O que traz', 'Acesso']}
          rows={[
            ['Primer Primitives', 'Cores, tipografia e espaçamento', 'Público'],
            ['Primer Web', 'Componentes da interface web', 'Público'],
            ['Primer Mobile', 'Componentes dos apps nativos', 'Só interno'],
            ['Octicons', 'Os ícones', 'Público'],
          ]}
        />
      </Section>

      <Section title="Variáveis e estilos">
        <Points
          items={[
            'Cores e tamanhos vêm como variáveis do Figma; texto e sombra, como estilos.',
            'As variáveis têm escopo: fgColor é para texto e bgColor para preenchimento.',
            'Desenhe em claro e escuro: são os dois modos que as bibliotecas cobrem.',
          ]}
        />
      </Section>
    </>
  )
}

export default { Page, source: 'https://primer.style/product/getting-started/figma/' } satisfies PageDoc
