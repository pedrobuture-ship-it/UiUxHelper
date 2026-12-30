import { Splitter, type SplitterProps } from 'antd'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, lines } from '../kit'

const pane = (label: string) => (
  <div style={{ display: 'grid', placeItems: 'center', height: '100%', padding: 8 }}>{label}</div>
)

const doc: ComponentDoc = {
  controls: [
    choice('orientation', 'Direção', 'horizontal', [
      ['horizontal', 'Lado a lado'],
      ['vertical', 'Empilhados'],
    ]),
    bool('collapsible', 'Recolhível', false, { hint: 'Setas na divisória fecham o primeiro painel.' }),
    bool('resizable', 'Arrastável', true),
    bool('limits', 'Limites no primeiro', false, { prop: 'min / max', hint: 'De 20% a 70% do total.' }),
    bool('lazy', 'Aplicar ao soltar', false, { prop: 'lazy', hint: 'Só redimensiona quando o arraste termina.' }),
  ],
  Preview: ({ values: v }) => (
    <Splitter
      key={`${v.orientation}`}
      className="an-wide"
      orientation={v.orientation as SplitterProps['orientation']}
      lazy={v.lazy as boolean}
      style={{ height: 220, border: '1px solid var(--colorNeutralStroke2)', borderRadius: 8 }}
    >
      <Splitter.Panel
        defaultSize="35%"
        min={v.limits ? '20%' : undefined}
        max={v.limits ? '70%' : undefined}
        collapsible={v.collapsible as boolean}
        resizable={v.resizable as boolean}
      >
        {pane('Lista')}
      </Splitter.Panel>
      <Splitter.Panel>{pane('Detalhes')}</Splitter.Panel>
    </Splitter>
  ),
  Usage: () => (
    <Usage
      intro={<>Divide uma área em painéis que a pessoa <b>redimensiona</b> arrastando, com tamanhos mínimo e máximo.</>}
      sections={[
        {
          title: 'Quando serve',
          good: { caption: 'Lista ao lado do detalhe, editor ao lado da prévia.', node: <p>Cada pessoa ajusta ao seu conteúdo</p> },
          bad: { caption: 'Um formulário curto não precisa de divisória.', node: <p>Nome e e-mail em painéis separados</p> },
        },
      ]}
      tips={['Só Splitter.Panel pode ser filho direto do Splitter.', 'Defina min para nenhum painel sumir sem querer.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Splitter'],
      body: jsx(
        'Splitter',
        [str('orientation', v.orientation, 'horizontal'), flag('lazy', v.lazy), { text: 'style={{ height: 300 }}' }],
        [
          ...jsx(
            'Splitter.Panel',
            [
              { text: 'defaultSize="35%"' },
              !!v.limits && { key: 'limits', text: 'min="20%"' },
              !!v.limits && { key: 'limits', text: 'max="70%"' },
              flag('collapsible', v.collapsible),
              !v.resizable && { key: 'resizable', text: 'resizable={false}' },
            ],
            lines('Lista'),
          ),
          line('<Splitter.Panel>Detalhes</Splitter.Panel>'),
        ],
      ),
    }),
  props: propTable<SplitterProps>()([
    { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Direção da divisão.' },
    { name: 'lazy', type: 'boolean', default: 'false', description: 'Aplica o tamanho só ao soltar.' },
    { name: 'onResize', type: '(sizes) => void', default: '—', description: 'Durante o arraste.' },
    { name: 'onResizeEnd', type: '(sizes) => void', default: '—', description: 'Ao soltar.' },
    { name: 'onCollapse', type: '(collapsed, sizes) => void', default: '—', description: 'Ao recolher ou abrir.' },
    { name: 'destroyOnHidden', type: 'boolean', default: 'false', description: 'Remove o conteúdo de um painel fechado.' },
    { name: 'draggerIcon', type: 'ReactNode', default: '—', description: 'Ícone da divisória.' },
  ]),
}

export default doc
