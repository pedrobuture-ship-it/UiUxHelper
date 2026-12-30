import { theme } from 'antd'
import { useState } from 'react'
import { Cards, Copy, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'

const hues = [
  ['blue', 'Azul'],
  ['geekblue', 'Índigo'],
  ['purple', 'Roxo'],
  ['magenta', 'Magenta'],
  ['pink', 'Rosa'],
  ['red', 'Vermelho'],
  ['volcano', 'Vulcão'],
  ['orange', 'Laranja'],
  ['gold', 'Ouro'],
  ['yellow', 'Amarelo'],
  ['lime', 'Lima'],
  ['green', 'Verde'],
  ['cyan', 'Ciano'],
] as const
type Hue = (typeof hues)[number][0]

const functional = [
  ['colorPrimary', 'Ação principal, seleção, destaque'],
  ['colorSuccess', 'Deu certo'],
  ['colorWarning', 'Atenção'],
  ['colorError', 'Erro e perigo'],
  ['colorInfo', 'Informação'],
  ['colorLink', 'Links'],
] as const

const neutrals = [
  ['colorText', 'Texto principal'],
  ['colorTextSecondary', 'Texto de apoio'],
  ['colorTextTertiary', 'Legendas'],
  ['colorTextQuaternary', 'Desativado e dicas de campo'],
  ['colorBgLayout', 'Fundo da página'],
  ['colorBgContainer', 'Fundo de componentes'],
  ['colorBgElevated', 'Fundo de popups'],
  ['colorBorder', 'Borda de campos'],
  ['colorBorderSecondary', 'Divisões'],
] as const

function Page() {
  const [hue, setHue] = useState<Hue>('blue')
  const { token } = theme.useToken()
  const swatch = (value: string) => <span style={{ display: 'inline-block', width: 28, height: 16, background: value, border: `1px solid ${token.colorBorder}`, borderRadius: 4, verticalAlign: 'middle' }} />
  const table = (rows: readonly (readonly [keyof typeof token, string])[]) => (
    <Table head={['Token', '', 'Valor neste tema', 'Uso']} rows={rows.map(([name, use]) => [<code>{name}</code>, swatch(String(token[name])), <code>{String(token[name])}</code>, use])} />
  )

  return (
    <>
      <p>
        O sistema separa as <b>paletas de base</b> das <b>cores de produto</b>: a da marca, as funcionais e as neutras. A
        principal é o sexto tom do azul.
      </p>

      <Section title="Três papéis">
        <Cards
          items={[
            { title: 'Marca', text: 'Ações principais, estado de operação, informação em destaque e gráficos.' },
            { title: 'Funcionais', text: 'Sucesso, erro, alerta e link. Mantenha o que as pessoas já entendem.' },
            { title: 'Neutras', text: 'Texto, fundo, borda e divisores, em geral por transparência.' },
          ]}
        />
      </Section>

      <Section title="Paletas de base">
        <p>Dez tons por matiz, gerados pelo algoritmo do tema. Clique para copiar o token.</p>
        <Segmented<Hue> label="Matiz" value={hue} options={hues.map(([v, l]) => [v, l])} onChange={setHue} />
        <div className="colors">
          {Array.from({ length: 10 }, (_, i) => {
            const name = `${hue}${i + 1}` as keyof typeof token
            return (
              <Copy key={name} text={`token.${name}`} className="color">
                <span style={{ background: String(token[name]) }} />
                <b>{name}</b>
                <code>{String(token[name])}</code>
              </Copy>
            )
          })}
        </div>
      </Section>

      <Section title="Funcionais">{table(functional)}</Section>
      <Section title="Neutras">{table(neutrals)}</Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://ant.design/docs/spec/colors' }

export default page
