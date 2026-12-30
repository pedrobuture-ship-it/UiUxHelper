import { Points, Section } from '../../page'
import type { PageDoc } from '../../types'
import { Tokens } from '../tokens'

const box = (css: string) => <span style={{ display: 'block', width: 72, height: 36, margin: 8, borderRadius: 6, background: 'var(--pf-t--global--background--color--floating--default)', border: '1px solid var(--pf-t--global--border--color--subtle)', boxShadow: css }} />

function Page({ dark }: { dark: boolean }) {
  return (
    <>
      <p>
        A sombra diz o que está <b>por cima</b>: quanto mais alta a camada, maior a sombra. No PatternFly ela vem em três
        tamanhos, também em versões direcionais.
      </p>

      <Section title="Sombras">
        <Tokens
          dark={dark}
          sample={box}
          rows={[
            ['global--box-shadow--sm', 'Pequena: elementos levemente destacados.'],
            ['global--box-shadow--md', 'Média: o que flutua sobre a página, como menus.'],
            ['global--box-shadow--lg', 'Grande: o que fica acima de tudo, como diálogos.'],
          ]}
        />
      </Section>

      <Section title="Direcionais">
        <p>Para painéis presos a uma borda.</p>
        <Tokens
          dark={dark}
          sample={box}
          rows={[
            ['global--box-shadow--md--top', 'Para cima.'],
            ['global--box-shadow--md--bottom', 'Para baixo.'],
            ['global--box-shadow--md--left', 'Para a esquerda.'],
            ['global--box-shadow--md--right', 'Para a direita.'],
          ]}
        />
      </Section>

      <Section title="Camadas (z-index)">
        <Tokens
          dark={dark}
          rows={['xs', 'sm', 'md', 'lg', 'xl', '2xl'].map((s) => [`global--z-index--${s}`, s])}
        />
      </Section>

      <Section title="Cuidados">
        <Points
          items={[
            'Elevação é hierarquia, não enfeite.',
            'No tema escuro a sombra aparece menos: a cor do fundo ajuda a separar.',
            'No alto contraste, ponha borda onde havia só sombra.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.patternfly.org/foundations-and-styles/design-tokens/all-design-tokens' }

export default page
