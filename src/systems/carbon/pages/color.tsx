import { InlineNotification, Tag } from '@carbon/react'
import { useState } from 'react'
import { Copy, Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Compare } from '../../usage'
import { kebab, themeNames, value, type ThemeName } from '../tokens'

const groups: Record<string, string[]> = {
  Fundos: ['background', 'layer01', 'layer02', 'layer03', 'field01', 'backgroundInverse'],
  'Texto e bordas': ['textPrimary', 'textSecondary', 'textPlaceholder', 'borderSubtle00', 'borderStrong01', 'focus'],
  Interação: ['interactive', 'buttonPrimary', 'buttonSecondary', 'buttonDangerPrimary', 'linkPrimary', 'highlight'],
  Apoio: ['supportError', 'supportSuccess', 'supportWarning', 'supportInfo', 'supportCautionMajor', 'supportCautionUndefined'],
}

const states = ['buttonPrimary', 'buttonPrimaryHover', 'buttonPrimaryActive']
const stateNames = ['Repouso', 'Hover', 'Ativo']

function Swatch({ theme, token, label }: { theme: ThemeName; token: string; label?: string }) {
  return (
    <Copy text={`var(--cds-${kebab(token)})`} className="color">
      <span style={{ background: value(theme, token) }} />
      <b>{label ?? `$${kebab(token)}`}</b>
      <code>{value(theme, token)}</code>
    </Copy>
  )
}

function Page({ dark }: { dark: boolean }) {
  const [theme, setTheme] = useState<ThemeName>(dark ? 'g100' : 'white')
  const [group, setGroup] = useState('Fundos')

  return (
    <>
      <p>
        A base é uma família de <b>cinzas neutros</b>, que organiza a tela em zonas com pequenas diferenças de tom. O{' '}
        <b>azul</b> é a cor de ação em todos os produtos. As outras entram pouco e com motivo.
      </p>

      <Section title="Tokens por tema">
        <p>Clique numa cor para copiar a variável.</p>
        <Segmented label="Tema" value={theme} options={themeNames} onChange={setTheme} />
        <Segmented label="Grupo" value={group} options={Object.keys(groups)} onChange={setGroup} />
        <div className="colors">
          {groups[group].map((token) => (
            <Swatch key={token} theme={theme} token={token} />
          ))}
        </div>
      </Section>

      <Section title="Estados">
        <div className="colors">
          {states.map((token, i) => (
            <Swatch key={token} theme={theme} token={token} label={stateNames[i]} />
          ))}
        </div>
        <Points
          items={[
            'Fundos escuros clareiam na interação; claros escurecem.',
            'Hover anda meio degrau na paleta; ativo, dois degraus; selecionado, um.',
            'Foco é um contorno de 2px: azul nos temas claros, branco nos escuros.',
            'Desativado é sempre cinza e apagado, sem foco nem hover.',
          ]}
        />
      </Section>

      <Section title="Contraste contando degraus">
        <p>
          Cada matiz tem dez valores, de 10 a 100, além de preto e branco. A distância entre dois degraus já indica o
          contraste.
        </p>
        <Table head={['Sobre', '4,5 : 1 com', '3 : 1 com']} rows={[['Branco', '60 até preto', '50 até preto'], ['Gray 10', '60 até preto', '50 até preto'], ['Gray 90', '50 até branco', '60 até branco'], ['Gray 100', '50 até branco', '60 até branco']]} />
      </Section>

      <Section title="Cor com significado">
        <Compare
          good={{
            caption: 'Ícone e texto repetem o que a cor diz.',
            node: <InlineNotification kind="error" title="Falha" subtitle="Cartão recusado" lowContrast hideCloseButton />,
          }}
          bad={{
            caption: 'Só a cor separa um estado do outro.',
            node: (
              <div className="row">
                <Tag type="green">● </Tag>
                <Tag type="red">● </Tag>
              </div>
            ),
          }}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.carbondesignsystem.com/building-blocks/foundations/color/overview' }
export default page
