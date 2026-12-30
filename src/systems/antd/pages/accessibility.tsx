import { theme } from 'antd'
import { Points, Section, Snippet, Table } from '../../page'
import type { PageDoc } from '../../types'

type Rgba = [number, number, number, number]

const parse = (color: string): Rgba => {
  if (color.startsWith('#')) {
    const hex = color.slice(1)
    const full = hex.length === 3 ? [...hex].map((c) => c + c).join('') : hex
    return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16)).concat(1) as Rgba
  }
  const [r, g, b, a = 1] = color.match(/[\d.]+/g)!.map(Number)
  return [r, g, b, a]
}

/** Razão de contraste da WCAG, com o texto translúcido misturado ao fundo. */
const contrast = (text: string, background: string) => {
  const front = parse(text)
  const back = parse(background)
  const mixed = [0, 1, 2].map((i) => front[i] * front[3] + back[i] * (1 - front[3]))
  const light = (rgb: number[]) => {
    const [r, g, b] = rgb.map((v) => {
      const c = v / 255
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
    })
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  }
  const [a, b] = [light(mixed), light(back.slice(0, 3))].sort((x, y) => y - x)
  return (a + 0.05) / (b + 0.05)
}

function Page() {
  const { token } = theme.useToken()
  const pairs = [
    ['colorText', 'colorBgContainer'],
    ['colorTextSecondary', 'colorBgContainer'],
    ['colorTextTertiary', 'colorBgContainer'],
    ['colorTextQuaternary', 'colorBgContainer'],
    ['colorLink', 'colorBgContainer'],
    ['colorErrorText', 'colorBgContainer'],
    ['colorTextLightSolid', 'colorPrimary'],
  ] as const

  return (
    <>
      <p>
        Na documentação conferida (versão 6.7) <b>não há um guia próprio de acessibilidade</b>. O que está escrito é a meta
        de contraste: a página de tipografia fala em nível AAA da WCAG (7:1) para textos e títulos sobre o fundo, e a de
        cores diz considerar a WCAG 2.0 nos neutros. Vale medir no seu tema.
      </p>

      <Section title="Contraste dos tokens neste tema">
        <Table
          head={['Texto', 'Fundo', 'Razão', 'AA (4,5:1)', 'AAA (7:1)']}
          rows={pairs.map(([text, background]) => {
            const ratio = contrast(token[text], token[background])
            return [
              <span style={{ color: token[text], background: token[background], padding: '2px 8px', borderRadius: 4 }}>{text}</span>,
              <code>{background}</code>,
              ratio.toFixed(2).replace('.', ',') + ':1',
              ratio >= 4.5 ? 'passa' : 'não passa',
              ratio >= 7 ? 'passa' : 'não passa',
            ]
          })}
        />
        <p>
          Os valores são calculados agora, a partir dos tokens. Alternando o tema eles mudam. Os tons terciário e
          quaternário servem para apoio e desativado, não para texto que precisa ser lido.
        </p>
      </Section>

      <Section title="O que o pacote já faz">
        <Points
          items={[
            <>O efeito do <code>BorderBeam</code> some quando o sistema pede menos movimento.</>,
            <>O token <code>motion: false</code> desliga as animações dos componentes.</>,
            <><code>Tooltip</code> e companhia aceitam abrir por foco, não só com o mouse.</>,
          ]}
        />
        <Snippet code={`<ConfigProvider theme={{ token: { motion: false } }}>`} />
      </Section>

      <Section title="O que fica com você">
        <Points
          items={[
            'Ícones do @ant-design/icons se anunciam com o nome em inglês (por exemplo, "search"): em botão só de ícone, dê um aria-label em português.',
            'Todo campo com rótulo (Form.Item com label) e erro escrito, não só cor.',
            'Percorra a tela só com o teclado e teste com um leitor de tela: componente pronto não garante página acessível.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://ant.design/docs/spec/font' }

export default page
