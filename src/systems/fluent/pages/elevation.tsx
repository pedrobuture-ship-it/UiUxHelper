import { tokens, webDarkTheme, webLightTheme } from '@fluentui/react-components'
import { useState } from 'react'
import { Copy, Points, Section } from '../../page'
import type { PageDoc } from '../../types'

const levels = [
  [2, 'Cartões sem borda; botão flutuante pressionado.', 'Faixa de opções, ícones e botões de destaque.'],
  [4, 'Cartões sem borda.', 'Cartões, itens de grade e de lista.'],
  [8, 'Botões flutuantes, cartões e barras elevados.', 'Barras de comando, menus suspensos e tooltips.'],
  [16, 'Cartões sem borda e botões flutuantes quando pressionados.', 'Balões e cartões ao passar o mouse.'],
  [28, 'Folha inferior, navegação lateral e abas elevadas.', 'Folha inferior, navegação lateral e abas elevadas.'],
  [64, 'Diálogos.', 'Painéis e diálogos.'],
] as const

// Fórmulas da página oficial para sombra sobre cor.
function onColor(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
  const luminosity = 0.2126 * r + 0.7152 * g + 0.0722 * b
  return { luminosity: Math.round(luminosity), key: Math.round(42 - 0.116 * luminosity), ambient: Math.round(34 - 0.09 * luminosity) }
}

function Page({ dark }: { dark: boolean }) {
  const theme = dark ? webDarkTheme : webLightTheme
  const [color, setColor] = useState('#0f6cbd')
  const { luminosity, key, ambient } = onColor(color)

  return (
    <>
      <p>
        Elevação é a distância percebida em relação à superfície de trás. Sombra curta e nítida: perto. Sombra grande e
        suave: longe. A luz vem sempre da mesma direção.
      </p>

      <Section title="Os seis níveis">
        <p>O número é o desfoque da sombra principal em px. Clique num cartão para copiar o token.</p>
        <div className="cards">
          {levels.map(([n, light, darkUse]) => (
            <Copy key={n} text={`tokens.shadow${n}`} className="shadow" style={{ boxShadow: tokens[`shadow${n}`] }}>
              <strong>shadow{n}</strong>
              <span>{dark ? darkUse : light}</span>
              <code>{theme[`shadow${n}`]}</code>
            </Copy>
          ))}
        </div>
      </Section>

      <Section title="Duas sombras em uma">
        <p>
          Cada nível soma uma sombra <b>principal</b>, direcional, que define a borda, e uma <b>ambiente</b>, difusa, que
          sugere a distância. No Windows, um contorno faz o papel da principal.
        </p>
      </Section>

      <Section title="Sobre superfícies coloridas">
        <p>
          A rampa comum some sobre cor. A opacidade é recalculada pela luminosidade da superfície. No código, use os
          tokens de sombra de marca (<code>shadow2Brand</code> a <code>shadow64Brand</code>).
        </p>
        <label className="control">
          <span>Cor da superfície</span>
          <input type="color" value={color} onChange={(e) => setColor(e.target.value)} />
        </label>
        <p>
          Luminosidade {luminosity} → sombra principal {key}% · ambiente {ambient}%
        </p>
        <div className="row" style={{ background: color, padding: 24, borderRadius: 8, gap: 24 }}>
          {([['Calculada', `0 0 2px rgba(0,0,0,${ambient / 100}), 0 4px 8px rgba(0,0,0,${key / 100})`], ['shadow8 comum', tokens.shadow8]] as const).map(([name, shadow]) => (
            <div key={name} style={{ flex: 1, padding: 16, borderRadius: 6, background: color, boxShadow: shadow, color: luminosity > 140 ? '#000' : '#fff' }}>
              {name}
            </div>
          ))}
        </div>
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'Mesma direção de sombra em toda a interface.',
            'Use a elevação para mostrar importância e ajudar a percorrer a tela.',
            'Não use a rampa neutra sobre superfícies coloridas.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://fluent2.microsoft.design/elevation' }
export default page
