import { Button, Checkbox, TextInput } from '@carbon/react'
import { useState } from 'react'
import { Cards, Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'
import { kebab, themeNames, value, type ThemeName } from '../tokens'

const texts = ['textPrimary', 'textSecondary', 'textPlaceholder', 'textDisabled', 'linkPrimary']
const fronts = Object.fromEntries(texts.map((t) => [t, `$${kebab(t)}`]))

/** Luminância relativa da WCAG; `rgba` é misturado sobre o fundo. */
function rgb(color: string, under = [0, 0, 0]) {
  if (color.startsWith('#')) return [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16))
  const [r, g, b, a = 1] = color.match(/[\d.]+/g)!.map(Number)
  return [r, g, b].map((c, i) => c * a + under[i] * (1 - a))
}
const luminance = (c: number[]) => {
  const [r, g, b] = c.map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
function contrast(front: string, back: string) {
  const under = rgb(back)
  const [a, b] = [luminance(rgb(front, under)), luminance(under)].sort((x, y) => y - x)
  return (a + 0.05) / (b + 0.05)
}

function Page({ dark }: { dark: boolean }) {
  const [theme, setTheme] = useState<ThemeName>(dark ? 'g100' : 'white')
  const [front, setFront] = useState('textPrimary')
  const back = value(theme, 'background')
  const ratio = contrast(value(theme, front), back)

  return (
    <>
      <p>
        A IBM trata acessibilidade como requisito. Os componentes seguem o IBM Accessibility Checklist, baseado em WCAG
        AA, na Section 508 e em normas europeias. Componente acessível ajuda, mas não garante uma tela acessível.
      </p>

      <Section title="Contraste">
        <Table head={['Elemento', 'Mínimo']} rows={[['Texto comum', '4,5 : 1'], ['Texto grande (24px, ou 19px semibold)', '3 : 1'], ['Partes de componentes e gráficos', '3 : 1']]} />
        <p>Meça um par de tokens:</p>
        <Segmented label="Tema" value={theme} options={themeNames} onChange={setTheme} />
        <Segmented label="Texto" value={front} options={Object.entries(fronts) as [string, string][]} onChange={setFront} />
        <div className="demo" style={{ background: back, color: value(theme, front) }}>
          Relatório enviado com sucesso — <b>{ratio.toFixed(2)} : 1</b>
        </div>
        <p role="status">
          {ratio >= 4.5 ? 'Passa para qualquer texto.' : ratio >= 3 ? 'Só passa para texto grande.' : 'Não passa.'}
          {front === 'textDisabled' && ' Elementos desativados ficam fora da regra de contraste, de propósito.'}
        </p>
      </Section>

      <Section title="Teclado">
        <p>Use Tab e Shift + Tab nos campos abaixo e repare no contorno de foco.</p>
        <div className="demo stack" style={{ gap: 12, maxWidth: 280 }}>
          <TextInput id="a11y-name" labelText="Nome" />
          <Checkbox id="a11y-news" labelText="Receber novidades" />
          <Button size="sm">Salvar</Button>
        </div>
        <Points
          items={[
            'Tudo que se clica precisa funcionar com Enter ou Espaço.',
            'A ordem do foco segue a ordem do HTML: cabeçalho, navegação, conteúdo, rodapé.',
            'Prefira elementos nativos; use ARIA para completar, não para substituir.',
            'Marque as regiões da página (header, nav, main), para o leitor de tela saltar entre elas.',
          ]}
        />
      </Section>

      <Section title="Para quem se desenha">
        <Cards
          items={[
            { title: 'Pessoas cegas', text: 'Toda informação visual precisa existir em texto. Teste com um leitor de tela.' },
            { title: 'Baixa visão', text: 'Zoom, contraste alto e ampliadores não podem quebrar o layout.' },
            { title: 'Daltonismo', text: 'Cor nunca é o único sinal: junte ícone, forma ou texto.' },
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.carbondesignsystem.com/building-blocks/foundations/accessibility' }
export default page
