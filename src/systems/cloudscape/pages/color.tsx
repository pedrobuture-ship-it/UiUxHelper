import { useState } from 'react'
import { Cards, Points, Section, Segmented } from '../../page'
import type { PageDoc } from '../../types'
import { Swatches } from '../swatches'

const roles = {
  Superfície: ['color-background-layout-main', 'color-background-container-content', 'color-background-input-default', 'color-border-divider-default', 'color-border-input-default'],
  Texto: ['color-text-heading-default', 'color-text-body-default', 'color-text-label', 'color-text-status-inactive', 'color-text-link-default'],
  Interativo: ['color-background-button-primary-default', 'color-background-button-primary-hover', 'color-text-button-primary-default', 'color-border-button-normal-default', 'color-border-item-focused'],
  Estado: ['color-text-status-success', 'color-text-status-warning', 'color-text-status-error', 'color-text-status-info', 'color-background-status-success', 'color-background-status-warning', 'color-background-status-error', 'color-background-status-info'],
}
type Role = keyof typeof roles

function Page({ dark }: { dark: boolean }) {
  const [role, setRole] = useState<Role>('Superfície')

  return (
    <>
      <p>
        Cada cor tem um <b>papel</b>. A paleta vem da marca AWS, mas o código deve usar os tokens, que já trazem o valor claro e
        o escuro; números fixos quebram a troca de modo.
      </p>

      <Section title="Significados">
        <Cards
          items={[
            { title: 'Azul', text: 'O que é interativo, e informação.' },
            { title: 'Verde', text: 'Sucesso.' },
            { title: 'Amarelo', text: 'Atenção.' },
            { title: 'Vermelho', text: 'Erro.' },
            { title: 'Cinza', text: 'Estrutura, texto e desativado.' },
          ]}
        />
      </Section>

      <Section title={`Tokens por papel (modo ${dark ? 'escuro' : 'claro'})`}>
        <Segmented label="Papel" value={role} options={Object.keys(roles) as Role[]} onChange={setRole} />
        <Swatches names={roles[role]} dark={dark} />
      </Section>

      <Section title="Cuidados">
        <Points
          items={[
            'Não dependa só da cor: junte ícone, texto ou forma.',
            'Confira o contraste nos dois modos.',
            'Use o token pelo que ele significa, não pela aparência.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://cloudscape.design/foundation/visual-foundation/colors/' }

export default page
