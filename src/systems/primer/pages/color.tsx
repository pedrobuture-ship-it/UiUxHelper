import { useState } from 'react'
import { Label } from '@primer/react'
import { Copy, Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Compare } from '../../usage'
import '@primer/primitives/dist/css/functional/themes/dark-dimmed.css'
import '@primer/primitives/dist/css/functional/themes/dark-high-contrast.css'
import '@primer/primitives/dist/css/functional/themes/light-high-contrast.css'
import { themeAttributes, themes, useComputed, type ThemeName } from '../tokens'

const groups = {
  Fundos: ['bgColor-default', 'bgColor-muted', 'bgColor-inset', 'bgColor-emphasis', 'bgColor-neutral-muted', 'bgColor-disabled'],
  Texto: ['fgColor-default', 'fgColor-muted', 'fgColor-link', 'fgColor-onEmphasis', 'fgColor-disabled'],
  Bordas: ['borderColor-default', 'borderColor-muted', 'borderColor-emphasis', 'borderColor-accent-emphasis'],
  Semânticas: ['bgColor-accent-emphasis', 'bgColor-success-emphasis', 'bgColor-attention-emphasis', 'bgColor-severe-emphasis', 'bgColor-danger-emphasis', 'bgColor-done-emphasis', 'bgColor-sponsors-emphasis'],
}
type Group = keyof typeof groups

function Swatch({ token, theme }: { token: string; theme: ThemeName }) {
  const [ref, value] = useComputed<HTMLSpanElement>('background-color', [theme])
  return (
    <Copy text={`var(--${token})`} className="color">
      <span ref={ref} style={{ background: `var(--${token})` }} />
      <b>{token}</b>
      <code>{value}</code>
    </Copy>
  )
}

const role = (name: string, meaning: string) => [
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
    <span style={{ width: 12, height: 12, borderRadius: 3, background: `var(--bgColor-${name}-emphasis)` }} />
    <code>{name}</code>
  </span>,
  meaning,
]

function Page({ dark }: { dark: boolean }) {
  const [theme, setTheme] = useState<ThemeName>(dark ? 'dark' : 'light')
  const [group, setGroup] = useState<Group>('Fundos')

  return (
    <>
      <p>
        O Primer tem dois modos, claro e escuro, distribuídos em vários temas, com versões de alto contraste e para
        daltonismo. A base é uma escala de cinzas que se inverte entre os modos, por isso quase todos os tokens servem
        aos dois.
      </p>

      <Section title="Tokens por tema">
        <p>Clique numa cor para copiar a variável.</p>
        <Segmented label="Tema" value={theme} options={Object.entries(themes) as [ThemeName, string][]} onChange={setTheme} />
        <Segmented label="Grupo" value={group} options={Object.keys(groups) as Group[]} onChange={setGroup} />
        <div className="colors" {...themeAttributes(theme)}>
          {groups[group].map((token) => (
            <Swatch key={token} token={token} theme={theme} />
          ))}
        </div>
      </Section>

      <Section title="Papéis">
        <Table
          head={['Papel', 'Significa']}
          rows={[
            role('accent', 'Links, seleção, foco e informação neutra.'),
            role('success', 'Botão principal e tudo que deu certo.'),
            role('attention', 'Aviso e processo em andamento.'),
            role('severe', 'Mais grave que um aviso.'),
            role('danger', 'Ação destrutiva e erro.'),
            role('open', 'Tarefa ou pull request aberto.'),
            role('closed', 'Encerrado.'),
            role('done', 'Concluído.'),
            role('sponsors', 'Patrocínio.'),
          ]}
        />
      </Section>

      <Section title="Muted e emphasis">
        <Points
          items={[
            'muted: fundo ou borda suave, para chamar um pouco de atenção.',
            'emphasis: fundo forte, sempre com texto fgColor-onEmphasis.',
            'Cor de texto semântica contrasta com os fundos default e muted.',
            'Nunca use um token base direto: ele não muda com o tema.',
          ]}
        />
      </Section>

      <Section title="Cor com significado">
        <Compare
          good={{ caption: 'A palavra diz o estado.', node: <div><Label variant="danger">Falhou</Label></div> }}
          bad={{ caption: 'Uma bolinha vermelha, sem texto, não diz nada a quem não a distingue.', node: <span role="img" aria-label="bolinha vermelha" style={{ display: 'inline-block', width: 12, height: 12, borderRadius: '50%', background: 'var(--bgColor-danger-emphasis)' }} /> }}
        />
      </Section>
    </>
  )
}

export default { Page, source: 'https://primer.style/product/getting-started/foundations/color-usage/' } satisfies PageDoc
