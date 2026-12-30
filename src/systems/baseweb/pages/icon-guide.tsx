import { createDarkTheme, createLightTheme, ThemeProvider } from 'baseui'
import * as icons from 'baseui/icon'
import { ArrowLeft, ArrowRight, type IconProps } from 'baseui/icon'
import { Pagination } from 'baseui/pagination'
import { useMemo, useState, type ComponentType } from 'react'
import { Copy, Points, Section, Segmented, Snippet } from '../../page'
import type { PageDoc } from '../../types'
import { Compare } from '../../usage'
import { Button } from 'baseui/button'

const all = Object.entries(icons).filter(([name]) => !/^(Icon|Styled|getSvgStyles|default)|Spinner|Blank/.test(name)) as [string, ComponentType<{ size?: number; title?: string }>][]

const Back = ({ size, title }: IconProps) => <ArrowLeft size={size} title={title ?? undefined} />
const Forward = ({ size, title }: IconProps) => <ArrowRight size={size} title={title ?? undefined} />

function Page({ dark }: { dark: boolean }) {
  const [swap, setSwap] = useState<'padrão' | 'trocados'>('trocados')
  const theme = useMemo(() => {
    const create = dark ? createDarkTheme : createLightTheme
    return create(swap === 'trocados' ? { icons: { ChevronLeft: Back, ChevronRight: Forward } } : {})
  }, [dark, swap])

  return (
    <>
      <p>
        O conjunto que vem na biblioteca é pequeno, {all.length} ícones, e existe para os próprios componentes. Num
        produto de verdade, você deve trazer a sua família.
      </p>

      <Section title="Os que vêm prontos">
        <p>Clique para copiar o import.</p>
        <div className="icons">
          {all.map(([name, Glyph]) => (
            <Copy key={name} text={`import { ${name} } from 'baseui/icon'`}>
              <Glyph size={24} title="" />
              <code>{name}</code>
            </Copy>
          ))}
        </div>
      </Section>

      <Section title="Troque pelo tema">
        <p>O tema aceita outros desenhos para os ícones internos. Aqui, as setas da paginação.</p>
        <Segmented label="Setas" value={swap} options={[['padrão', 'Originais'], ['trocados', 'Trocadas']]} onChange={setSwap} />
        <ThemeProvider theme={theme}>
          <Pagination size="mini" numPages={8} currentPage={3} labels={{ prevButton: 'Anterior', nextButton: 'Próxima', preposition: 'de' }} />
        </ThemeProvider>
        <Snippet
          code={`import { createTheme } from 'baseui'
import { ArrowLeft, type IconProps } from 'baseui/icon'

const Back = ({ size, title }: IconProps) => <ArrowLeft size={size} title={title ?? undefined} />

const theme = createTheme({ icons: { ChevronLeft: Back } })`}
        />
      </Section>

      <Section title="Uso">
        <Compare
          good={{ caption: 'O ícone reforça o texto.', node: <div><Button startEnhancer={() => <icons.Plus size={16} title="" />}>Adicionar parada</Button></div> }}
          bad={{ caption: 'Sozinho, deixa dúvida.', node: <div><Button shape="square" aria-label="Exemplo de botão sem texto"><icons.Plus size={16} title="" /></Button></div> }}
        />
        <Points
          items={[
            'Herda a cor do texto. Tamanhos usuais: 16 com texto, 24 sozinho.',
            <>Ícone de enfeite não precisa ser lido: passe <code>title=""</code>.</>,
            <>Para um desenho seu, envolva o SVG no componente <code>Icon</code>, com viewBox de 24.</>,
          ]}
        />
      </Section>
    </>
  )
}

const doc: PageDoc = { Page, source: 'https://baseweb.design/components/icon/' }
export default doc
