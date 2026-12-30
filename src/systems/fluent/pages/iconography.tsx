import { tokens } from '@fluentui/react-components'
import {
  AddFilled, AddRegular, ArrowDownloadFilled, ArrowDownloadRegular, BookmarkFilled, BookmarkRegular, CalendarFilled, CalendarRegular,
  CameraFilled, CameraRegular, CartFilled, CartRegular, ChatFilled, ChatRegular, CheckmarkFilled, CheckmarkRegular, DeleteFilled, DeleteRegular,
  DocumentFilled, DocumentRegular, EditFilled, EditRegular, FilterFilled, FilterRegular, FolderFilled, FolderRegular, HeartFilled, HeartRegular,
  HomeFilled, HomeRegular, MailFilled, MailRegular, PersonFilled, PersonRegular, SearchFilled, SearchRegular, SettingsFilled, SettingsRegular,
  ShieldFilled, ShieldRegular, StarFilled, StarRegular,
} from '@fluentui/react-icons'
import { useState } from 'react'
import { Cards, Copy, Points, Range, Section, Segmented } from '../../page'
import type { PageDoc } from '../../types'
import { Compare } from '../../usage'

const icons = [
  ['Add', AddRegular, AddFilled], ['ArrowDownload', ArrowDownloadRegular, ArrowDownloadFilled], ['Bookmark', BookmarkRegular, BookmarkFilled],
  ['Calendar', CalendarRegular, CalendarFilled], ['Camera', CameraRegular, CameraFilled], ['Cart', CartRegular, CartFilled],
  ['Chat', ChatRegular, ChatFilled], ['Checkmark', CheckmarkRegular, CheckmarkFilled], ['Delete', DeleteRegular, DeleteFilled],
  ['Document', DocumentRegular, DocumentFilled], ['Edit', EditRegular, EditFilled], ['Filter', FilterRegular, FilterFilled],
  ['Folder', FolderRegular, FolderFilled], ['Heart', HeartRegular, HeartFilled], ['Home', HomeRegular, HomeFilled],
  ['Mail', MailRegular, MailFilled], ['Person', PersonRegular, PersonFilled], ['Search', SearchRegular, SearchFilled],
  ['Settings', SettingsRegular, SettingsFilled], ['Shield', ShieldRegular, ShieldFilled], ['Star', StarRegular, StarFilled],
] as const

const colors = {
  Neutra: tokens.colorNeutralForeground1,
  Marca: tokens.colorBrandForeground1,
  Perigo: tokens.colorStatusDangerForeground1,
}

function Page() {
  const [theme, setTheme] = useState<'Regular' | 'Filled'>('Regular')
  const [size, setSize] = useState(24)
  const [color, setColor] = useState<keyof typeof colors>('Neutra')

  return (
    <>
      <p>
        O Fluent tem três coleções: ícones de <b>sistema</b> (comandos, navegação e status), de <b>lançamento de
        produto</b> (os apps da Microsoft) e de <b>tipo de arquivo</b>. Os de sistema são código aberto, sob licença MIT.
      </p>

      <Section title="Ícones de sistema">
        <div className="options">
          <Segmented label="Tema" value={theme} options={[['Regular', 'Regular'], ['Filled', 'Filled']]} onChange={setTheme} />
          <Segmented label="Cor" value={color} options={Object.keys(colors) as (keyof typeof colors)[]} onChange={setColor} />
          <Range label="Tamanho" value={size} min={12} max={48} step={4} unit="px" onChange={setSize} />
        </div>
        <p>
          <b>Regular</b> orienta (baixar, comprar, abrir). <b>Filled</b> marca o que está selecionado ou precisa de mais
          peso. {size <= 12 && <b>Com 12px, só para informar: não use para clicar.</b>}
        </p>
        <div className="icons">
          {icons.map(([name, Regular, Filled]) => {
            const Icon = theme === 'Regular' ? Regular : Filled
            return (
              <Copy key={name} text={`<${name}${theme} />`}>
                <Icon style={{ fontSize: size, color: colors[color] }} aria-hidden />
                <code>{name}</code>
              </Copy>
            )
          })}
        </div>
      </Section>

      <Section title="Como usar">
        <Compare
          good={{
            caption: 'Uma cor só, sólida.',
            node: (
              <div className="row" style={{ fontSize: 28 }}>
                <HomeRegular />
                <MailRegular />
                <CalendarRegular />
              </div>
            ),
          }}
          bad={{
            caption: 'Cada um de uma cor desequilibra o conjunto.',
            node: (
              <div className="row" style={{ fontSize: 28 }}>
                <HomeRegular style={{ color: '#e81123' }} />
                <MailRegular style={{ color: '#10893e' }} />
                <CalendarRegular style={{ color: '#f7630c' }} />
              </div>
            ),
          }}
        />
        <Points
          items={[
            'O nome descreve o desenho, não a função: "Shield", e não "security".',
            'Modificadores (um selo que acrescenta uma ação) são sempre Filled e ficam embaixo, à direita. Não exagere.',
            'Quanto mais precisa a ferramenta, menor pode ser o ícone. Em telas pequenas, aumente para o toque.',
            'Confira o significado do símbolo na cultura de quem vai usar.',
          ]}
        />
      </Section>

      <Section title="As outras coleções">
        <Cards
          items={[
            { title: 'Lançamento de produto', text: 'Nunca substituem o logo da Microsoft e nunca mudam de cor. Abaixo de 48px há desenhos simplificados; acima, amplie em múltiplos (48 → 192).' },
            { title: 'Tipo de arquivo', text: 'Os coloridos ficam melhores em 16, 48 e 96px. Vêm em SVG e WebP; PNG tem mais suporte, mas pede vários tamanhos.' },
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://fluent2.microsoft.design/iconography' }
export default page
