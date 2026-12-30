import { Button, Menu, MenuButton, MenuItem, MenuList, MenuPopover, MenuTrigger, SplitButton, tokens, webLightTheme, type Theme } from '@fluentui/react-components'
import { useState } from 'react'
import { Cards, Copy, Points, Range, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Compare } from '../../usage'

const radii = ['None', 'Small', 'Medium', 'Large', 'XLarge', '2XLarge', 'Circular'] as const
const strokes = [['Thin', 1], ['Thick', 2], ['Thicker', 4], ['Thickest', 6]] as const

const shape = { width: 72, height: 44, background: tokens.colorBrandBackground, borderRadius: tokens.borderRadiusMedium }

function Page() {
  const [radius, setRadius] = useState<(typeof radii)[number]>('Medium')
  const [width, setWidth] = useState(4)
  const [cap, setCap] = useState<'round' | 'butt' | 'square'>('round')
  const token = `borderRadius${radius}` as keyof Theme

  return (
    <>
      <p>Forma, raio dos cantos e traço definem os contornos da interface.</p>

      <Section title="Quatro formas">
        <Cards
          items={[
            { title: <div style={shape} />, text: <><b>Retângulo</b>: botões, campos, menus, cartões e imagens.</> },
            { title: <div style={{ ...shape, width: 44, borderRadius: '50%' }} />, text: <><b>Círculo</b>: avatares e o que representa pessoas.</> },
            { title: <div style={{ ...shape, height: 24, margin: '10px 0', borderRadius: 999 }} />, text: <><b>Pílula</b>: trilhos, interruptores, tags e seleção em listas.</> },
            {
              title: (
                <div style={{ ...shape, height: 36, marginBottom: 8, position: 'relative' }}>
                  <div style={{ position: 'absolute', bottom: -4, left: 16, width: 10, height: 10, background: 'inherit', transform: 'rotate(45deg)' }} />
                </div>
              ),
              text: <><b>Bico</b>: superfícies flutuantes ligadas a um objeto, como popovers.</>,
            },
          ]}
        />
        <p>Uma forma se separa do fundo por preenchimento ou por borda.</p>
      </Section>

      <Section title="Raio dos cantos">
        <Segmented label="Token" value={radius} options={[...radii]} onChange={setRadius} />
        <div className="demo row">
          <div style={{ width: radius === 'Circular' ? 90 : 160, height: 90, background: tokens.colorBrandBackground, borderRadius: tokens[token] as string }} />
          <Copy text={`tokens.${token}`} className="bar">
            <code>
              {token} = {String(webLightTheme[token])}
            </code>
          </Copy>
        </div>
        <Table
          head={['Nome no site', 'Uso', 'No site', 'No pacote']}
          rows={[
            ['None', 'barras de navegação e de abas', '0', '0'],
            ['Small', 'badges pequenos', '2px', '2px'],
            ['Medium', 'botões e dropdown (o padrão)', '4px', '4px'],
            ['Large', 'botões grandes', '8px', '6px (8px é XLarge)'],
            ['X-Large', 'folhas e popovers', '12px', '8px (12px é 2XLarge)'],
            ['Circle', 'personas', '50%', 'Circular'],
          ]}
        />
        <Compare
          good={{
            caption: 'As duas metades formam um só controle.',
            node: (
              <Menu>
                <MenuTrigger disableButtonEnhancement>{(props) => <SplitButton menuButton={props}>Salvar</SplitButton>}</MenuTrigger>
                <MenuPopover>
                  <MenuList>
                    <MenuItem>Salvar como…</MenuItem>
                  </MenuList>
                </MenuPopover>
              </Menu>
            ),
          }}
          bad={{
            caption: 'Cantos e vão no meio soltam as partes.',
            node: (
              <div className="row" style={{ gap: 2 }}>
                <Button>Salvar</Button>
                <MenuButton aria-label="Mais opções" />
              </div>
            ),
          }}
        />
        <Points
          items={['Formas menores que 32px usam 2px.', 'Não arredonde componentes que encostam na borda da tela.', 'No celular, siga as regras do iOS e do Android.']}
        />
      </Section>

      <Section title="Traço">
        <div className="stack" style={{ gap: 2 }}>
          {strokes.map(([name, mobile]) => {
            const t = `strokeWidth${name}` as const
            return (
              <Copy key={name} text={`tokens.${t}`} className="bar">
                <code>{t}</code>
                <code>
                  web {webLightTheme[t]} · celular {mobile}px
                </code>
                <span style={{ width: 120, height: tokens[t] }} />
              </Copy>
            )
          })}
        </div>
        <div className="options">
          <Range label="Espessura" value={width} min={1} max={12} unit="px" onChange={setWidth} />
          <Segmented label="Ponta" value={cap} options={[['round', 'Redonda'], ['butt', 'Reta'], ['square', 'Quadrada (evite)']]} onChange={setCap} />
        </div>
        <svg width="100%" height="40" role="img" aria-label="Linha tracejada de exemplo">
          <line x1="12" y1="20" x2="95%" y2="20" stroke={tokens.colorBrandStroke1} strokeWidth={width} strokeLinecap={cap} strokeDasharray={`${width * 4} ${width * 3}`} />
        </svg>
        <p>Engrosse o traço conforme o tamanho do elemento: o anel de um avatar vai de 2px a 4px. O tracejado cresce junto com a espessura.</p>
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://fluent2.microsoft.design/shapes' }
export default page
