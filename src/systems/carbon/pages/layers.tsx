import { TextInput } from '@carbon/react'
import { useState } from 'react'
import { Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'
import { themeNames, value, type ThemeName } from '../tokens'

const levels = ['background', 'layer01', 'layer02', 'layer03']
const labels = ['Fundo', 'Camada 1', 'Camada 2', 'Camada 3']

function Page({ dark }: { dark: boolean }) {
  const [theme, setTheme] = useState<ThemeName>(dark ? 'g100' : 'white')

  const stack = (level: number): React.ReactNode => (
    <div style={{ padding: 12, background: value(theme, levels[level]), color: value(theme, 'textPrimary'), border: `1px solid ${value(theme, 'borderSubtle00')}` }}>
      <small>
        {labels[level]} · {value(theme, levels[level])}
      </small>
      {level < levels.length - 1 && <div style={{ marginTop: 8 }}>{stack(level + 1)}</div>}
    </div>
  )

  return (
    <>
      <p>
        No Carbon a profundidade vem da <b>cor</b>, não de sombra. Cada superfície colocada sobre outra usa o próximo
        nível de camada.
      </p>
      <Section title="O modelo de camadas">
        <Segmented label="Tema" value={theme} options={themeNames} onChange={setTheme} />
        {stack(0)}
        <Table
          head={['Temas', 'Regra']}
          rows={[
            ['white e g10 (claros)', 'Alternam entre branco e Gray 10 a cada camada.'],
            ['g90 e g100 (escuros)', 'Ficam um degrau mais claros a cada camada.'],
          ]}
        />
      </Section>
      <Section title="No código">
        <p>
          O componente <code>Layer</code> sobe o nível, e tokens sem número, como <code>--cds-layer</code> e{' '}
          <code>--cds-field</code>, passam a valer o do novo nível. Há três níveis.
        </p>
        <div className="demo stack" style={{ gap: 8 }}>
          <TextInput id="layers-name" labelText="Campo direto no fundo" />
        </div>
      </Section>
      <Section title="Momentos de alto contraste">
        <Points
          items={[
            'Os tokens inverse colocam algo escuro num tema claro (e o contrário), como a dica.',
            'O componente Theme aplica outro tema a um trecho, por exemplo um cabeçalho escuro numa tela clara.',
            'Sombra fica para o que flutua de verdade: menus, popovers e dicas.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.carbondesignsystem.com/building-blocks/foundations/color/usage' }
export default page
