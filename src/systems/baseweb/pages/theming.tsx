import { createDarkTheme, createLightTheme, ThemeProvider } from 'baseui'
import { Button } from 'baseui/button'
import { Checkbox } from 'baseui/checkbox-v2'
import { Input } from 'baseui/input'
import { Tag } from 'baseui/tag'
import { useMemo, useState } from 'react'
import { Points, Range, Section, Segmented, Snippet, Table } from '../../page'
import type { PageDoc } from '../../types'

const brands = { Original: null, Roxo: '#7356bf', Verde: '#0e8345', Laranja: '#c54600' } as const
type Brand = keyof typeof brands

function Page({ dark }: { dark: boolean }) {
  const [brand, setBrand] = useState<Brand>('Roxo')
  const [radius, setRadius] = useState(8)
  const color = brands[brand]

  const theme = useMemo(() => {
    const create = dark ? createDarkTheme : createLightTheme
    return create({
      colors: color ? { buttonPrimaryFill: color, buttonPrimaryText: '#ffffff', borderSelected: color } : {},
      borders: { buttonBorderRadius: `${radius}px`, inputBorderRadius: `${radius}px`, tagBorderRadius: `${radius}px` },
    })
  }, [dark, color, radius])

  const colors = color ? `  colors: {\n    buttonPrimaryFill: '${color}',\n    buttonPrimaryText: '#ffffff',\n    borderSelected: '${color}',\n  },\n` : ''
  const code = `import { ${dark ? 'createDarkTheme' : 'createTheme'}, BaseProvider } from 'baseui'

const theme = ${dark ? 'createDarkTheme' : 'createTheme'}({
${colors}  borders: {
    buttonBorderRadius: '${radius}px',
    inputBorderRadius: '${radius}px',
    tagBorderRadius: '${radius}px',
  },
})

<BaseProvider theme={theme}>…</BaseProvider>`

  return (
    <>
      <p>
        O tema é um objeto com todos os valores visuais. Os componentes leem dele, e o seu código também deve ler. Vêm
        dois prontos, <code>LightTheme</code> e <code>DarkTheme</code>.
      </p>

      <Section title="Monte um tema">
        <Segmented label="Cor principal" value={brand} options={Object.keys(brands) as Brand[]} onChange={setBrand} />
        <Range label="Cantos" value={radius} min={0} max={24} unit="px" onChange={setRadius} />
        <ThemeProvider theme={theme}>
          <div className="info" style={{ gap: 16 }}>
            <div className="row">
              <Button>Confirmar</Button>
              <Button kind="secondary">Voltar</Button>
              <Tag closeable={false}>Novo</Tag>
              <Checkbox checked onChange={() => {}}>
                Lembrar
              </Checkbox>
            </div>
            <Input aria-label="Exemplo de campo" placeholder="Para onde?" />
          </div>
        </ThemeProvider>
        <Snippet code={code} />
      </Section>

      <Section title="O que há no tema">
        <Table
          head={['Parte', 'Guarda']}
          rows={[
            [<code>colors</code>, 'Cores semânticas e de componente'],
            [<code>typography</code>, 'Os estilos de texto, com fonte, tamanho e altura de linha'],
            [<code>sizing</code>, 'A escala de espaços e tamanhos'],
            [<code>borders</code>, 'Bordas e raios de canto'],
            [<code>lighting</code>, 'Sombras e camadas de escurecimento'],
            [<code>animation</code>, 'Durações e curvas'],
            [<><code>breakpoints</code> e <code>grid</code></>, 'Larguras de tela e a grade'],
            [<code>direction</code>, 'Sentido da leitura'],
            [<code>zIndex</code>, 'Ordem das camadas'],
          ]}
        />
      </Section>

      <Section title="Regras">
        <Points
          items={[
            <>Use <code>BaseProvider</code> uma vez, no alto do aplicativo: ele traz o tema e o gerenciador de camadas.</>,
            <>Para dar outro tema a só uma parte da tela, use <code>ThemeProvider</code>, como no exemplo acima.</>,
            'Acrescentar propriedades ao tema é seguro; tirar pode quebrar um componente.',
            <><code>createTheme</code> parte do tema claro e <code>createDarkTheme</code>, do escuro.</>,
          ]}
        />
      </Section>
    </>
  )
}

const doc: PageDoc = { Page, source: 'https://baseweb.design/guides/theming/' }
export default doc
