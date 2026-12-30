import { Button, tokens, webDarkTheme, webLightTheme } from '@fluentui/react-components'
import { useState, type CSSProperties } from 'react'
import { Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'

type Material = 'solid' | 'acrylic' | 'mica' | 'smoke'

const about: Record<Material, string> = {
  solid: 'Opaco, o mais comum. Separa regiões com cor e elevação. Tem versão clara e escura.',
  acrylic: 'Semitransparente, como vidro fosco. Para superfícies passageiras, que fecham com um clique fora: menus e popovers.',
  mica: 'Opaco, levemente tingido pelo fundo da área de trabalho quando a janela está ativa. Inativa, fica neutro.',
  smoke: 'Escurece o que está atrás para mostrar que há algo bloqueando, como um diálogo. É sempre preto translúcido, nos dois temas.',
}

function Page({ dark }: { dark: boolean }) {
  const theme = dark ? webDarkTheme : webLightTheme
  const [material, setMaterial] = useState<Material>('acrylic')
  const [wallpaper, setWallpaper] = useState('#8a3ffc')
  const [active, setActive] = useState(true)
  const base = theme.colorNeutralBackground2

  const surface: Record<Material, CSSProperties> = {
    solid: { background: base },
    acrylic: { background: `color-mix(in srgb, ${base} 60%, transparent)`, backdropFilter: 'blur(18px) saturate(1.4)' },
    mica: { background: active ? `color-mix(in srgb, ${base} 86%, ${wallpaper})` : base },
    smoke: { background: base },
  }

  return (
    <>
      <p>Materiais são os acabamentos das superfícies, principalmente no Windows.</p>

      <Section title="Experimente">
        <div className="options">
          <Segmented label="Material" value={material} options={[['solid', 'Sólido'], ['acrylic', 'Acrílico'], ['mica', 'Mica'], ['smoke', 'Fumaça']]} onChange={setMaterial} />
          <label className="control">
            <span>Fundo da área de trabalho</span>
            <input type="color" value={wallpaper} onChange={(e) => setWallpaper(e.target.value)} />
          </label>
          {material === 'mica' && (
            <label>
              <input type="checkbox" checked={active} onChange={(e) => setActive(e.target.checked)} /> Janela ativa
            </label>
          )}
        </div>
        <p>{about[material]}</p>
        <div style={{ position: 'relative', height: 220, borderRadius: 8, overflow: 'hidden', background: `radial-gradient(circle at 25% 30%, ${wallpaper}, transparent 60%), radial-gradient(circle at 80% 75%, #ff8c00, transparent 55%), #10394f` }}>
          {/* fumaça: a janela inteira escurece e o diálogo fica sólido */}
          <div style={{ position: 'absolute', inset: 24, padding: 16, borderRadius: 8, boxShadow: tokens.shadow16, color: tokens.colorNeutralForeground1, ...(material === 'smoke' ? { background: base } : surface[material]) }}>
            <strong>Configurações</strong>
            <p style={{ fontSize: 40, margin: '8px 0', letterSpacing: 2, opacity: 0.35 }}>▮▮▮▮▮▮</p>
          </div>
          {material === 'smoke' && (
            <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', background: 'rgba(0,0,0,0.4)' }}>
              <div className="stack" style={{ padding: 16, borderRadius: 8, background: base, color: tokens.colorNeutralForeground1, boxShadow: tokens.shadow64 }}>
                <span>Excluir este item?</span>
                <Button appearance="primary" onClick={() => setMaterial('solid')}>
                  Excluir
                </Button>
              </div>
            </div>
          )}
        </div>
        <p>
          <small>Simulação em CSS, para dar a ideia. No Windows é o sistema que aplica o efeito.</small>
        </p>
      </Section>

      <Section title="Qual usar">
        <Table
          head={['Material', 'Transparência', 'Onde']}
          rows={[
            ['Sólido', 'não', 'base da maioria das telas'],
            ['Acrílico', 'sim', 'menus, popovers e outras superfícies passageiras'],
            ['Mica', 'não', 'base da janela, mostrando o foco'],
            ['Fumaça', 'sim', 'atrás de diálogos e experiências imersivas'],
          ]}
        />
        <Points items={['Confira o que a sua plataforma suporta antes de escolher.', 'Materiais transparentes são a exceção, não a regra.']} />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://fluent2.microsoft.design/material' }
export default page
