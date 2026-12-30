import { CalendarFilled, CalendarRegular, DeleteFilled, DeleteRegular, HeartFilled, HeartRegular, MailFilled, MailRegular, SettingsFilled, SettingsRegular, type FluentIconsProps } from '@fluentui/react-icons'
import { example, jsx, line, propTable, raw } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'

const icons = {
  Calendar: [CalendarRegular, CalendarFilled],
  Mail: [MailRegular, MailFilled],
  Heart: [HeartRegular, HeartFilled],
  Settings: [SettingsRegular, SettingsFilled],
  Delete: [DeleteRegular, DeleteFilled],
} as const

type Name = keyof typeof icons

const styles = [
  { value: 'Regular', hint: 'Contorno. O estilo de repouso, na maior parte da interface.' },
  { value: 'Filled', hint: 'Preenchido. Indica selecionado ou ativo.' },
]

const pick = (name: unknown, style: unknown) => icons[name as Name][style === 'Filled' ? 1 : 0]

function Glyph({ values }: { values: Values }) {
  const Icon = pick(values.name, values.style)
  return <Icon style={{ fontSize: Number(values.fontSize) }} primaryFill={values.brand ? 'var(--colorBrandForeground1)' : undefined} />
}

const doc: ComponentDoc = {
  controls: [
    { type: 'variant', key: 'style', prop: false, label: 'Estilo', default: 'Regular', options: styles },
    { type: 'select', key: 'name', prop: false, label: 'Ícone', default: 'Calendar', options: Object.keys(icons).map((value) => ({ value })) },
    { type: 'range', key: 'fontSize', label: 'Tamanho', default: 48, min: 16, max: 96, step: 4, hint: 'Em pixels. 16, 20 e 24 são os mais comuns na interface.' },
    { type: 'boolean', key: 'brand', prop: 'primaryFill', label: 'Cor da marca', default: false, hint: 'Sem isso, o ícone usa a cor do texto em volta.' },
  ],

  Preview: ({ values }) => <Glyph values={values} />,
  Sample: ({ values, option }) => <Glyph values={{ ...values, style: option, fontSize: 24 }} />,

  Usage: () => (
    <Usage
      intro={
        <>
          Ícones representam <b>conceitos, objetos ou ações</b>. Precisam ser reconhecíveis e ter função.
        </>
      }
      sections={[
        {
          title: 'Estado',
          good: {
            caption: 'Preenchido só no item selecionado.',
            node: (
              <div className="row" style={{ fontSize: 28 }}>
                <MailFilled primaryFill="var(--colorBrandForeground1)" />
                <CalendarRegular />
                <SettingsRegular />
              </div>
            ),
          },
          bad: {
            caption: 'Estilos misturados sem motivo confundem.',
            node: (
              <div className="row" style={{ fontSize: 28 }}>
                <MailFilled />
                <CalendarRegular />
                <SettingsFilled />
              </div>
            ),
          },
        },
      ]}
      tips={[
        'Ícone sozinho num botão precisa de um nome acessível (aria-label).',
        'bundleIcon junta as versões Regular e Filled para trocar no hover.',
      ]}
    />
  ),

  code: (v) => {
    const name = `${v.name}${v.style}`
    const [open, ...rest] = jsx(name, [
      raw('fontSize', true, `style={{ fontSize: ${v.fontSize} }}`),
      raw('brand', v.brand, 'primaryFill={tokens.colorBrandForeground1}'),
    ])
    return example({
      imports: v.brand ? ['tokens'] : [],
      extraImports: [line(`import { ${name} } from '@fluentui/react-icons'`, 'name')],
      body: [{ ...open, key: 'style' }, ...rest],
    })
  },

  props: propTable<FluentIconsProps>()([
    { name: 'primaryFill', type: 'string', default: "'currentColor'", description: 'Cor do ícone.' },
    { name: 'title', type: 'string', default: '—', description: 'Nome acessível, quando o ícone tem significado.' },
    { name: 'filled', type: 'boolean', default: 'false', description: 'Em ícones feitos com bundleIcon, mostra a versão preenchida.' },
  ]),
}


export default doc
