import { Add, Bee, Calendar, Cloud, Email, Settings, TrashCan, User, Warning, type CarbonIconType } from '@carbon/icons-react'
import type { ComponentProps } from 'react'
import { jsx, num, propTable, str } from '../../code'
import { choice, txt, variant } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { icons as iconImport } from '../kit'
import { line } from '../../code'

const list: Record<string, CarbonIconType> = { Add, Bee, Calendar, Cloud, Email, Settings, TrashCan, User, Warning }

const doc: ComponentDoc = {
  controls: [
    variant('name', 'Ícone', 'Calendar', Object.fromEntries(Object.keys(list).map((n) => [n, ''])), { prop: false }),
    choice('size', 'Tamanho', '32', [['16', '16', 'Ao lado de texto. O padrão.'], ['20', '20', 'Botões e campos.'], ['24', '24', 'Cabeçalhos.'], ['32', '32', 'Destaques.']]),
    txt('label', 'Nome acessível', '', { prop: 'aria-label', hint: 'Vazio se o ícone só enfeita um texto.' }),
  ],
  Preview: ({ values }) => {
    const Icon = list[String(values.name)]
    return <Icon size={Number(values.size)} aria-label={String(values.label) || undefined} />
  },
  Sample: ({ option }) => {
    const Icon = list[option]
    return <Icon size={24} />
  },
  Usage: () => (
    <Usage
      intro="A biblioteca de ícones do Carbon tem mais de 2 mil símbolos, desenhados para 16, 20, 24 e 32px. Use o ícone na mesma cor do texto."
      sections={[
        {
          title: 'Ícone e texto',
          good: { caption: 'Mesma cor, alinhado ao centro.', node: <div className="row"><Email /> Enviar por e-mail</div> },
          bad: { caption: 'Cor só de enfeite confunde com status.', node: <div className="row"><Email style={{ fill: '#da1e28' }} /> Enviar por e-mail</div> },
        },
      ]}
      tips={['Ícones ficam em @carbon/icons-react, não no pacote de componentes.']}
    />
  ),
  code: (v) => [
    iconImport('name', true, String(v.name)) || line(''),
    line(''),
    line('export function Example() {'),
    line('  return ('),
    ...jsx(String(v.name), [num('size', v.size, 16), v.label !== '' && str('label', v.label, undefined, 'aria-label')]).map((l) => ({ ...l, text: '    ' + l.text })),
    line('  )'),
    line('}'),
  ],
  props: propTable<ComponentProps<CarbonIconType>>()([
    { name: 'size', type: 'number | string', default: '16', description: 'Lado em pixels.' },
    { name: 'aria-label', type: 'string', default: '—', description: 'Nome para leitores de tela; sem ele o ícone é decorativo.' },
    { name: 'title', type: 'string', default: '—', description: 'Título do SVG.' },
    { name: 'className', type: 'string', default: '—', description: 'Classe CSS.' },
  ]),
}
export default doc
