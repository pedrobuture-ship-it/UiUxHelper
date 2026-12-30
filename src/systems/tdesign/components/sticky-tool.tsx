import { StickyTool, type StickyToolProps } from 'tdesign-react'
import { ChatIcon, HelpCircleIcon, UploadIcon } from 'tdesign-icons-react'
import { useState } from 'react'
import { jsx, line, propTable, str } from '../../code'
import { bool, choice, select } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons } from '../kit'

const { StickyItem } = StickyTool

function Demo({ values: v }: { values: Values }) {
  const [last, setLast] = useState('')
  return (
    // contain (.td-box) prende a barra, que é position: fixed, dentro da caixa.
    <div className="td-box" style={{ height: 260 }}>
      <p style={{ padding: '0 12px' }} aria-live="polite">{last ? `Escolhido: ${last}` : 'Conteúdo da página'}</p>
      <StickyTool
        key={`${v.placement}-${v.type}`}
        placement={v.placement as StickyToolProps['placement']}
        shape={v.shape as StickyToolProps['shape']}
        type={v.type as StickyToolProps['type']}
        offset={[-64, -8]}
        onClick={({ item }) => setLast(String(item.label))}
      >
        <StickyItem label="Ajuda" icon={<HelpCircleIcon />} popup={v.popup ? 'Central de ajuda' : undefined} />
        <StickyItem label="Chat" icon={<ChatIcon />} popup={v.popup ? 'Fale com o suporte' : undefined} />
        <StickyItem label="Enviar" icon={<UploadIcon />} />
      </StickyTool>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    select('placement', 'Posição', 'right-bottom', ['right-top', 'right-center', 'right-bottom', 'left-top', 'left-center', 'left-bottom']),
    choice('shape', 'Forma', 'square', [['square', 'Quadrada'], ['round', 'Arredondada']]),
    choice('type', 'Itens', 'normal', [['normal', 'Ícone e texto'], ['compact', 'Só ícone']]),
    bool('popup', 'Balão ao passar o mouse', true, { prop: 'StickyItem.popup' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>StickyTool é uma <b>barrinha presa à lateral</b> com atalhos que valem na página inteira, como ajuda e contato.</>}
      sections={[
        {
          title: 'Poucos atalhos',
          good: { caption: 'Dois ou três, usados a qualquer momento.', node: <p>Ajuda · Chat</p> },
          bad: { caption: 'Ações de um item específico pertencem ao item, não à lateral.', node: <p>"Excluir linha 3" preso na lateral</p> },
        },
      ]}
      tips={['No modo só ícone, o texto some: confira se cada ícone se explica.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['StickyTool'],
      extraImports: [icons('HelpCircleIcon', 'ChatIcon')],
      setup: [line('const { StickyItem } = StickyTool'), line('')],
      body: jsx(
        'StickyTool',
        [str('placement', v.placement, 'right-bottom'), str('shape', v.shape, 'square'), str('type', v.type, 'normal')],
        [
          line(`<StickyItem label="Ajuda" icon={<HelpCircleIcon />}${v.popup ? ' popup="Central de ajuda"' : ''} />`, 'popup'),
          line(`<StickyItem label="Chat" icon={<ChatIcon />}${v.popup ? ' popup="Fale com o suporte"' : ''} />`, 'popup'),
        ],
      ),
    }),
  props: propTable<StickyToolProps>()([
    { name: 'placement', type: "'right-bottom' | 'left-top' | …", default: "'right-bottom'", description: 'Canto ou lado.' },
    { name: 'shape', type: "'square' | 'round'", default: "'square'", description: 'Forma.' },
    { name: 'type', type: "'normal' | 'compact'", default: "'normal'", description: 'Com texto ou só ícone.' },
    { name: 'offset', type: '[x, y]', default: '[80, 24]', description: 'Ajuste da distância.' },
    { name: 'width', type: 'string | number', default: '—', description: 'Largura da barra.' },
    { name: 'list', type: 'StickyItemProps[]', default: '[]', description: 'Itens em dados: label, icon, popup, trigger.' },
    { name: 'onClick', type: '({ e, item }) => void', default: '—', description: 'Item clicado.' },
    { name: 'onHover', type: '({ e, item }) => void', default: '—', description: 'Item sob o mouse.' },
  ]),
}

export default doc
