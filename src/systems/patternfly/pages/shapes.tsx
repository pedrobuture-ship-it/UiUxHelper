import { Points, Section } from '../../page'
import type { PageDoc } from '../../types'
import { Tokens } from '../tokens'

const box = { display: 'block', width: 88, height: 56, background: 'var(--colorNeutralBackground2)', border: '1px solid var(--pf-t--global--border--color--default)' }

function Page({ dark }: { dark: boolean }) {
  return (
    <>
      <p>Canto e linha também são tokens: cada componente usa o do seu papel, e o tema pode trocá-los.</p>

      <Section title="Cantos">
        <Tokens
          dark={dark}
          sample={(css) => <span style={{ ...box, borderRadius: css }} />}
          rows={[
            ['global--border--radius--sharp', 'Sem arredondar.'],
            ['global--border--radius--tiny', 'Peças miúdas.'],
            ['global--border--radius--small', 'Peças pequenas.'],
            ['global--border--radius--medium', 'Cartões e caixas.'],
            ['global--border--radius--large', 'Superfícies grandes.'],
            ['global--border--radius--pill', 'Pílula.'],
          ]}
        />
      </Section>

      <Section title="Cantos por papel">
        <Tokens
          dark={dark}
          sample={(css) => <span style={{ ...box, borderRadius: css }} />}
          rows={[
            ['global--border--radius--action--default', 'Botões.'],
            ['global--border--radius--control--default', 'Controles (pílula no tema Felt).'],
            ['global--border--radius--control--form-element', 'Campos de formulário.'],
          ]}
        />
      </Section>

      <Section title="Espessura da borda">
        <Tokens
          dark={dark}
          sample={(css) => <span style={{ ...box, borderWidth: css, borderColor: 'var(--colorBrandBackground)' }} />}
          rows={[
            ['global--border--width--regular', 'Comum.'],
            ['global--border--width--strong', 'Destaque.'],
            ['global--border--width--extra-strong', 'Indicador de item atual.'],
            ['global--border--width--control--default', 'Controle em repouso.'],
            ['global--border--width--control--hover', 'Controle ao passar o mouse.'],
            ['global--border--width--divider--default', 'Divisores.'],
          ]}
        />
      </Section>

      <Section title="Cuidados">
        <Points items={['Use o token do papel (controle, ação) antes do genérico.', 'No alto contraste, bordas passam a separar o que antes a sombra separava.']} />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.patternfly.org/foundations-and-styles/design-tokens/all-design-tokens' }

export default page
