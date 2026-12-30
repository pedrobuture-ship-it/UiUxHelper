import {
  BellFilled, BellOutlined, BellTwoTone, CalendarFilled, CalendarOutlined, CalendarTwoTone, CheckCircleFilled, CheckCircleOutlined, CheckCircleTwoTone,
  HeartFilled, HeartOutlined, HeartTwoTone, SettingFilled, SettingOutlined, SettingTwoTone, StarFilled, StarOutlined, StarTwoTone, SyncOutlined,
} from '@ant-design/icons'
import { type GetProps } from 'antd'
import { flag, jsx, line, num, propTable } from '../../code'
import { bool, choice, range, select } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { icons, lines } from '../kit'

const set = {
  Bell: [BellOutlined, BellFilled, BellTwoTone],
  Calendar: [CalendarOutlined, CalendarFilled, CalendarTwoTone],
  CheckCircle: [CheckCircleOutlined, CheckCircleFilled, CheckCircleTwoTone],
  Heart: [HeartOutlined, HeartFilled, HeartTwoTone],
  Setting: [SettingOutlined, SettingFilled, SettingTwoTone],
  Star: [StarOutlined, StarFilled, StarTwoTone],
}
const themes = ['Outlined', 'Filled', 'TwoTone']
type Name = keyof typeof set

function Demo({ values: v }: { values: Values }) {
  const Icon = set[v.name as Name][themes.indexOf(String(v.theme))]
  return (
    <Icon
      spin={v.spin as boolean}
      rotate={Number(v.rotate) || undefined}
      twoToneColor={v.theme === 'TwoTone' && v.color ? String(v.color) : undefined}
      style={{ fontSize: Number(v.size), color: v.theme !== 'TwoTone' && v.color ? String(v.color) : undefined }}
      aria-label={String(v.name)}
    />
  )
}

const doc: ComponentDoc = {
  controls: [
    select('name', 'Ícone', 'Bell', [
      ['Bell', 'Sino'],
      ['Calendar', 'Calendário'],
      ['CheckCircle', 'Confirmado'],
      ['Heart', 'Coração'],
      ['Setting', 'Engrenagem'],
      ['Star', 'Estrela'],
    ], { prop: 'componente' }),
    choice(
      'theme',
      'Estilo',
      'Outlined',
      [
        ['Outlined', 'Contorno', 'O mais usado na interface.'],
        ['Filled', 'Cheio', 'Para marcar o que está ligado ou selecionado.'],
        ['TwoTone', 'Dois tons', 'Mais decorativo, para telas vazias e destaques.'],
      ],
      { prop: 'sufixo', hint: 'O estilo faz parte do nome do componente.' },
    ),
    range('size', 'Tamanho (px)', 48, [12, 96, 2], { prop: 'style' }),
    select(
      'color',
      'Cor',
      '',
      [
        ['', 'Herdada'],
        ['#1677ff', 'Azul'],
        ['#52c41a', 'Verde'],
        ['#faad14', 'Ouro'],
        ['#ff4d4f', 'Vermelho'],
      ],
      { prop: 'style', hint: 'No estilo de dois tons vai em twoToneColor.' },
    ),
    range('rotate', 'Giro (graus)', 0, [0, 360, 45]),
    bool('spin', 'Girando', false, { hint: 'Para indicar trabalho em andamento.' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Os ícones vêm do pacote <code>@ant-design/icons</code>: cada um é um componente SVG, que herda a cor e o tamanho do texto.
        </>
      }
      sections={[
        {
          title: 'Significado',
          good: {
            caption: 'O ícone acompanha o texto, que diz o que é.',
            node: (
              <span className="row">
                <SyncOutlined /> Sincronizar agora
              </span>
            ),
          },
          bad: { caption: 'Sozinho e sem rótulo, a pessoa precisa adivinhar.', node: <SyncOutlined style={{ fontSize: 24 }} /> },
        },
      ]}
      tips={[
        'Importe cada ícone pelo nome, para o pacote final levar só o que usa.',
        'Ícone que comunica sozinho precisa de aria-label; o decorativo, de aria-hidden.',
        'O pacote também traz logotipos de empresas: confira as regras de cada marca antes de usar.',
      ]}
    />
  ),
  code: (v) => {
    const name = `${v.name}${v.theme}`
    const style = [Number(v.size) !== 14 && `fontSize: ${v.size}`, v.theme !== 'TwoTone' && v.color && `color: '${v.color}'`].filter(Boolean).join(', ')
    return [
      icons(name) || line(''),
      ...lines('', 'export function Example() {', '  return ('),
      ...jsx(name, [
        !!style && { key: 'size', text: `style={{ ${style} }}` },
        v.theme === 'TwoTone' && !!v.color && { key: 'color', text: `twoToneColor="${v.color}"` },
        num('rotate', v.rotate, 0),
        flag('spin', v.spin),
        { text: `aria-label="${v.name}"` },
      ]).map((l) => ({ ...l, text: `    ${l.text}` })),
      ...lines('  )', '}'),
    ]
  },
  props: propTable<GetProps<typeof HeartTwoTone>>()([
    { name: 'style', type: 'CSSProperties', default: '—', description: 'Tamanho (fontSize) e cor (color).' },
    { name: 'className', type: 'string', default: '—', description: 'Classe própria.' },
    { name: 'spin', type: 'boolean', default: 'false', description: 'Gira sem parar.' },
    { name: 'rotate', type: 'number', default: '—', description: 'Giro fixo, em graus.' },
    { name: 'twoToneColor', type: 'string | [string, string]', default: '—', description: 'Cor principal (e de apoio) dos ícones de dois tons.' },
  ]),
}

export default doc
