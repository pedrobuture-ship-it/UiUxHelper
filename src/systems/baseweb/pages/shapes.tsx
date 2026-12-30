import { useStyletron } from 'baseui'
import { Copy, Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

const radii = ['radius100', 'radius200', 'radius300', 'radius400', 'radius500'] as const
const borders = ['border100', 'border200', 'border300', 'border400', 'border500', 'border600'] as const
const shadows = ['shadow400', 'shadow500', 'shadow600', 'shadow700', 'shallowBelow', 'deepBelow'] as const

function Page() {
  const [, theme] = useStyletron()
  return (
    <>
      <p>
        Cantos, bordas e sombras separam uma superfície da outra. Use <b>um recurso por vez</b>: fundo, borda ou sombra
        costuma bastar.
      </p>

      <Section title="Cantos">
        <div className="row" style={{ flexWrap: 'wrap' }}>
          {radii.map((name) => (
            <Copy key={name} text={`theme.borders.${name}`} className="shadow" style={{ borderRadius: theme.borders[name], border: '1px solid var(--colorNeutralStroke1)' }}>
              <b>{name}</b>
              <code>{theme.borders[name]}</code>
            </Copy>
          ))}
        </div>
        <Table
          head={['Onde', 'Canto padrão']}
          rows={[
            ['Botões e campos', theme.borders.buttonBorderRadius],
            ['Botões e campos mini', theme.borders.buttonBorderRadiusMini],
            ['Popover', theme.borders.popoverBorderRadius],
            ['Tag', theme.borders.tagBorderRadius],
          ]}
        />
      </Section>

      <Section title="Bordas">
        <p>Todas têm 1 px. O número diz o quanto aparecem.</p>
        <div className="row" style={{ flexWrap: 'wrap' }}>
          {borders.map((name) => (
            <Copy key={name} text={`theme.borders.${name}`} className="shadow" style={{ ...theme.borders[name], borderRadius: 8 }}>
              <b>{name}</b>
            </Copy>
          ))}
        </div>
      </Section>

      <Section title="Sombras">
        <div className="row" style={{ flexWrap: 'wrap', gap: 24 }}>
          {shadows.map((name) => (
            <Copy key={name} text={`theme.lighting.${name}`} className="shadow" style={{ boxShadow: theme.lighting[name], borderRadius: 8 }}>
              <b>{name}</b>
            </Copy>
          ))}
        </div>
        <Table
          head={['Altura', 'Exemplo']}
          rows={[
            ['Baixa: 400 e 500', 'Um cartão que se destaca um pouco do fundo'],
            ['Média: 600 e shallow', 'Menu, popover, barra presa ao topo ou à base'],
            ['Alta: 700 e deep', 'Diálogo e gaveta'],
          ]}
        />
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'No tema escuro a sombra quase não aparece: conte com um fundo mais claro ou uma borda.',
            <>Existem <code>shallowAbove</code> e <code>deepAbove</code>, com a sombra para cima, para o que fica preso à base.</>,
            <>Ao usar uma borda do tema com <code>styled</code>, espalhe por extenso para não misturar formas curta e longa de CSS.</>,
          ]}
        />
      </Section>
    </>
  )
}

const doc: PageDoc = { Page, source: 'https://baseweb.design/guides/theming/' }
export default doc
