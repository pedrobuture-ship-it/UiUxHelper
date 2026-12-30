import { AppstoreOutlined, BarsOutlined, ScheduleOutlined } from '@ant-design/icons'
import { Segmented, type SegmentedProps } from 'antd'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, icons, lines, sizeControl, sizeDoc } from '../kit'

const views = [
  { value: 'lista', label: 'Lista', icon: <BarsOutlined />, name: 'BarsOutlined' },
  { value: 'grade', label: 'Grade', icon: <AppstoreOutlined />, name: 'AppstoreOutlined' },
  { value: 'agenda', label: 'Agenda', icon: <ScheduleOutlined />, name: 'ScheduleOutlined' },
]

const doc: ComponentDoc = {
  controls: [
    sizeControl(),
    choice('shape', 'Formato', 'default', [['default', 'Padrão'], ['round', 'Redondo']]),
    choice('orientation', 'Direção', 'horizontal', [['horizontal', 'Lado a lado'], ['vertical', 'Empilhado']]),
    choice('content', 'Conteúdo', 'text', [['text', 'Texto'], ['both', 'Ícone e texto'], ['icon', 'Só ícone']], { prop: 'options' }),
    bool('block', 'Largura total'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values: v }) => (
    <div className="an-wide row">
      <Segmented
        size={v.size as SegmentedProps['size']}
        shape={v.shape as SegmentedProps['shape']}
        orientation={v.orientation as SegmentedProps['orientation']}
        block={v.block as boolean}
        disabled={v.disabled as boolean}
        aria-label="Visão"
        options={views.map((o) => ({
          value: o.value,
          label: v.content === 'icon' ? undefined : o.label,
          icon: v.content === 'text' ? undefined : <span aria-label={o.label}>{o.icon}</span>,
        }))}
      />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={<>Escolha <b>uma</b> entre poucas opções à vista, em geral para trocar a visão do que está abaixo.</>}
      sections={[
        {
          title: 'Poucas e curtas',
          good: { caption: 'Três opções de uma palavra.', node: <Segmented options={['Dia', 'Semana', 'Mês']} /> },
          bad: { caption: 'Muitas opções viram uma faixa que não cabe; use Select.', node: <Segmented options={['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago']} size="small" /> },
        },
      ]}
      tips={['Para seções inteiras com conteúdo próprio, Tabs.', 'Só ícone pede rótulo acessível ou dica.']}
    />
  ),
  code: (v) => {
    const option = (o: (typeof views)[number]) =>
      [`value: '${o.value}'`, v.content !== 'icon' && `label: '${o.label}'`, v.content !== 'text' && `icon: <${o.name} />`].filter(Boolean).join(', ')
    return example({
      imports: ['Segmented'],
      extraImports: [v.content !== 'text' && icons(...views.map((o) => o.name))],
      body: jsx('Segmented', [
        str('size', v.size, 'medium'),
        str('shape', v.shape, 'default'),
        str('orientation', v.orientation, 'horizontal'),
        flag('block', v.block),
        flag('disabled', v.disabled),
        line(`options={[${views.map((o) => `{ ${option(o)} }`).join(', ')}]}`, 'content'),
      ]),
    })
  },
  props: propTable<SegmentedProps>()([
    { name: 'options', type: 'string[] | { value, label, icon, disabled, tooltip }[]', default: '[]', description: 'As opções.' },
    { name: 'value', type: 'string | number', default: '—', description: 'Escolhida, controlado.' },
    { name: 'defaultValue', type: 'string | number', default: 'a primeira', description: 'Escolhida no início.' },
    { name: 'onChange', type: '(valor) => void', default: '—', description: 'Mudou.' },
    sizeDoc,
    { name: 'shape', type: "'default' | 'round'", default: "'default'", description: 'Cantos.' },
    { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Direção.' },
    { name: 'block', type: 'boolean', default: 'false', description: 'Ocupa a largura do pai.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa tudo.' },
  ]),
}

export default doc
