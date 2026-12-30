import { Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'
import { shadow, token } from '../tokens'

const layers = [
  ['Elevado', 'background-elevated-color', 'Flutua sobre o resto: menus, popovers, barras flutuantes. Leva sombra.'],
  ['Camada 2', 'background-layer-2-color', 'A tela de edição ou o que separa o conteúdo principal.'],
  ['Camada 1', 'background-layer-1-color', 'O quadro do aplicativo em ferramentas profissionais.'],
  ['Base', 'background-base-color', 'O fundo das telas de navegação: o mais contrastado com o conteúdo.'],
  ['Área de apoio (pasteboard)', 'background-pasteboard-color', 'Em volta da prancheta; nada vai direto sobre ela.'],
]

const shadows = [
  ['drop-shadow-emphasized', 'Enfatizada', 'Um contêiner que pede mais atenção'],
  ['drop-shadow-elevated', 'Elevada', 'Menus, dicas e painéis sobre o conteúdo'],
  ['drop-shadow-dragged', 'Arrastada', 'O que está sendo arrastado'],
]

function Page({ dark }: { dark: boolean }) {
  const theme = dark ? 'dark' : 'light'

  return (
    <>
      <p>
        A profundidade vem primeiro das <b>camadas de fundo</b>, feitas de cinzas, e depois das <b>sombras</b>, para o que fica por cima de outra coisa. A
        hierarquia precisa continuar valendo nos dois temas.
      </p>

      <Section title="Camadas de fundo">
        <Table
          head={['Camada', 'Token', 'Neste tema', 'Uso']}
          rows={layers.map(([title, name, use]) => [
            title,
            <code>{name}</code>,
            <code>
              <span aria-hidden="true" style={{ display: 'inline-block', width: 10, height: 10, marginRight: 6, background: token(name, theme), border: '1px solid var(--colorNeutralStroke1)' }} />
              {token(name, theme)}
            </code>,
            use,
          ])}
        />
      </Section>

      <Section title="Sombras">
        <p>Cada sombra soma três camadas: a do contorno, a de transição e a ambiente.</p>
        <div className="cards" style={{ padding: 20, borderRadius: 12, background: token('background-base-color', theme) }}>
          {shadows.map(([name, title, use]) => (
            <div key={name} style={{ display: 'flex', flexDirection: 'column', gap: 4, padding: 16, borderRadius: 10, background: token('background-elevated-color', theme), color: token('neutral-content-color-default', theme), boxShadow: shadow(name, theme) }}>
              <strong>{title}</strong>
              <code>{name}</code>
              <span>{use}</span>
            </div>
          ))}
        </div>
        <Table head={['Token', 'box-shadow neste tema']} rows={shadows.map(([name]) => [<code>{name}</code>, <code>{shadow(name, theme)}</code>])} />
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'Contêiner não tem sombra por padrão.',
            'No tema escuro as sombras têm o triplo da opacidade, e o que flutua ganha também uma borda.',
            'Atrás de um diálogo há uma cortina: ela já mostra a elevação, sem sombra a mais.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://spectrum.adobe.com/foundations/styles/object-styles/drop-shadow' }

export default page
