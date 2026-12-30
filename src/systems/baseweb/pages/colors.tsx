import { useStyletron } from 'baseui'
import * as tokens from 'baseui/tokens'
import { useState } from 'react'
import { Cards, Copy, Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'

const groups = {
  Fundos: ['backgroundPrimary', 'backgroundSecondary', 'backgroundTertiary', 'backgroundInversePrimary', 'backgroundInverseSecondary', 'backgroundStateDisabled'],
  Conteúdo: ['contentPrimary', 'contentSecondary', 'contentTertiary', 'contentInversePrimary', 'contentStateDisabled', 'contentOnColor'],
  Bordas: ['borderOpaque', 'borderTransparent', 'borderSelected', 'borderAccent', 'borderNegative', 'borderWarning', 'borderPositive'],
  'Com significado': ['backgroundAccent', 'backgroundPositive', 'backgroundWarning', 'backgroundNegative', 'backgroundAccentLight', 'backgroundPositiveLight', 'backgroundWarningLight', 'backgroundNegativeLight'],
}
type Group = keyof typeof groups

const families = ['gray', 'red', 'orange', 'yellow', 'green', 'teal', 'blue', 'purple', 'magenta'] as const
const names: Record<(typeof families)[number], string> = { gray: 'Cinza', red: 'Vermelho', orange: 'Laranja', yellow: 'Amarelo', green: 'Verde', teal: 'Azul-petróleo', blue: 'Azul', purple: 'Roxo', magenta: 'Magenta' }
const steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900]

function Swatch({ name, value, copy }: { name: string; value: string; copy: string }) {
  return (
    <Copy text={copy} className="color">
      <span style={{ background: value }} />
      <b>{name}</b>
      <code>{value}</code>
    </Copy>
  )
}

function Page({ dark }: { dark: boolean }) {
  const [, theme] = useStyletron()
  const [group, setGroup] = useState<Group>('Fundos')
  const [family, setFamily] = useState<(typeof families)[number]>('blue')
  const colors = theme.colors as unknown as Record<string, string>
  const primitives = tokens.primitiveColors as Record<string, string>

  return (
    <>
      <p>
        A Base é quase toda em <b>preto, branco e cinza</b>. A cor aparece quando informa algo: destaque, sucesso, atenção
        ou erro.
      </p>

      <Section title="Três camadas">
        <Cards
          items={[
            { title: 'Primitiva', text: 'O valor puro, como green100. Só para montar temas.' },
            { title: 'Semântica', text: 'O papel, como contentPrimary. É a que você deve usar.' },
            { title: 'De componente', text: 'Uma parte específica, como buttonPrimaryFill. Para imitar um componente.' },
          ]}
        />
      </Section>

      <Section title={`Semânticas no tema ${dark ? 'escuro' : 'claro'}`}>
        <p>Clique para copiar. Troque o tema na barra de cima e veja os mesmos nomes com outros valores.</p>
        <Segmented label="Grupo" value={group} options={Object.keys(groups) as Group[]} onChange={setGroup} />
        <div className="colors">
          {groups[group].map((name) => (
            <Swatch key={name} name={name} value={colors[name]} copy={`theme.colors.${name}`} />
          ))}
        </div>
      </Section>

      <Section title="Primitivas">
        <p>Cada família tem duas escalas. A do tema escuro termina em Dark e vai do escuro ao claro.</p>
        <Segmented label="Família" value={family} options={families.map((f): [typeof f, string] => [f, names[f]])} onChange={setFamily} />
        <div className="colors">
          {steps.map((step) => {
            const name = `${family}${step}${dark ? 'Dark' : ''}`
            return <Swatch key={name} name={name} value={primitives[name]} copy={name} />
          })}
        </div>
      </Section>

      <Section title="O que significam">
        <Table
          head={['Papel', 'Use para']}
          rows={[
            [<code>accent</code>, 'Informação e destaque'],
            [<code>positive</code>, 'Deu certo'],
            [<code>warning</code>, 'Atenção'],
            [<code>negative</code>, 'Erro e ação sem volta'],
            [<code>inverse</code>, 'Bloco com as cores invertidas'],
          ]}
        />
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'Prefira as semânticas: elas trocam sozinhas entre claro e escuro.',
            <>Os nomes antigos, como <code>primaryA</code>, <code>accent</code> e <code>negative</code>, estão obsoletos e vão sair.</>,
            <>Para mudar uma cor em todo lugar, passe-a ao <code>createTheme</code>; para um caso só, use overrides.</>,
          ]}
        />
      </Section>
    </>
  )
}

const doc: PageDoc = { Page, source: 'https://baseweb.design/guides/colors/' }
export default doc
