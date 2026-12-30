import {
  BellFilled, BellOutlined, BellTwoTone, CalendarFilled, CalendarOutlined, CalendarTwoTone, CheckCircleFilled, CheckCircleOutlined, CheckCircleTwoTone,
  DeleteFilled, DeleteOutlined, DeleteTwoTone, EditFilled, EditOutlined, EditTwoTone, HomeFilled, HomeOutlined, HomeTwoTone,
  SettingFilled, SettingOutlined, SettingTwoTone, StarFilled, StarOutlined, StarTwoTone,
} from '@ant-design/icons'
import { theme } from 'antd'
import { useState, type ComponentType } from 'react'
import { Cards, Copy, Points, Range, Section, Segmented, Snippet } from '../../page'
import type { PageDoc } from '../../types'

type Icon = ComponentType<{ style?: React.CSSProperties; 'aria-hidden'?: boolean }>

const icons: Record<string, [Icon, Icon, Icon]> = {
  Bell: [BellOutlined, BellFilled, BellTwoTone],
  Calendar: [CalendarOutlined, CalendarFilled, CalendarTwoTone],
  CheckCircle: [CheckCircleOutlined, CheckCircleFilled, CheckCircleTwoTone],
  Delete: [DeleteOutlined, DeleteFilled, DeleteTwoTone],
  Edit: [EditOutlined, EditFilled, EditTwoTone],
  Home: [HomeOutlined, HomeFilled, HomeTwoTone],
  Setting: [SettingOutlined, SettingFilled, SettingTwoTone],
  Star: [StarOutlined, StarFilled, StarTwoTone],
}
const themes = ['Outlined', 'Filled', 'TwoTone'] as const
type Style = (typeof themes)[number]

function Page() {
  const { token } = theme.useToken()
  const [style, setStyle] = useState<Style>('Outlined')
  const [size, setSize] = useState(24)
  const column = themes.indexOf(style)

  return (
    <>
      <p>
        O pacote <code>@ant-design/icons</code> (MIT) traz os ícones de sistema em três estilos. A regra é serem claros,
        simples e <b>iguais no traço</b> em toda a interface.
      </p>

      <Section title="Estilos">
        <Segmented<Style> label="Estilo" value={style} options={[...themes]} onChange={setStyle} />
        <Range label="Tamanho" value={size} min={12} max={48} step={4} unit="px" onChange={setSize} />
        <p>Clique para copiar o nome.</p>
        <div className="icons">
          {Object.entries(icons).map(([name, set]) => {
            const Current = set[column]
            return (
              <Copy key={name} text={`<${name}${style} />`}>
                <Current style={{ fontSize: size, color: style === 'TwoTone' ? undefined : token.colorText }} aria-hidden />
                <code>{name}</code>
              </Copy>
            )
          })}
        </div>
      </Section>

      <Section title="Sistema e negócio">
        <Cards
          items={[
            { title: 'Ícones de sistema', text: 'Indicam ação, estado ou categoria, junto de controles e textos.' },
            { title: 'Ícones de negócio', text: 'Ilustram um assunto junto do texto: mais detalhados, de 32 a 64px (32, 48 ou 64), em uma cor neutra ou com até 40% da cor principal.' },
          ]}
        />
      </Section>

      <Section title="Usar">
        <Snippet code={`import { ${Object.keys(icons)[0]}Outlined } from '@ant-design/icons'\n\n<BellOutlined aria-label="Avisos" />`} />
        <Points
          items={[
            'O pacote também tem logotipos de marcas: eles pertencem às donas e não entram neste site.',
            'Sem rótulo próprio, o ícone se anuncia pelo nome em inglês.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://ant.design/docs/spec/icon' }

export default page
