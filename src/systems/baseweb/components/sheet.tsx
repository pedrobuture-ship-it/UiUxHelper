import { Delete } from 'baseui/icon'
import { Sheet, type SheetProps } from 'baseui/sheet'
import { line, propTable } from '../../code'
import { bool, range, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Título', 'Escolha a viagem'),
    txt('description', 'Descrição', 'Preços com desconto'),
    bool('leading', 'Botão de fechar', true, { prop: 'leadingAction' }),
    bool('progress', 'Andamento', false, { prop: 'progressBar' }),
    range('top', 'Altura da folha (px)', 200, [140, 260, 20], { prop: 'topPosition' }),
  ],
  Preview: ({ values }) => (
    <div style={{ width: 320, maxWidth: '100%', borderRadius: 12, overflow: 'hidden' }}>
      <Sheet
        title={String(values.title)}
        description={String(values.description)}
        topPosition={`${values.top}px`}
        leadingAction={values.leading ? { renderIcon: Delete, onClick: () => {}, label: 'Fechar' } : undefined}
        progressBar={values.progress ? ({ value: 40, 'aria-label': 'Etapa 2 de 5' } as SheetProps['progressBar']) : undefined}
        content={<p>Carro, moto ou bicicleta.</p>}
        overrides={{ Root: { style: { height: '320px' } } }}
      >
        <div style={{ height: '100%', display: 'grid', placeItems: 'center', background: '#4a7c6f', color: '#fff' }}>Mapa</div>
      </Sheet>
    </div>
  ),
  Usage: () => <Usage intro="Folha que sobe da base do celular e divide a tela com o conteúdo de trás, como um mapa." tips={['O conteúdo principal continua à vista.', 'Por padrão ocupa a altura da tela; aqui ela foi reduzida para caber na janela.', 'Para bloquear a tela, use Drawer com anchor bottom.']} />,
  code: (v) =>
    example({
      from: 'sheet',
      imports: v.progress ? ['Sheet', 'type SheetProps'] : ['Sheet'],
      extraImports: [!!v.leading && { key: 'leading', text: "import { Delete } from 'baseui/icon'" }],
      body: [
        line('<Sheet'),
        { key: 'title', text: `  title={${JSON.stringify(v.title)}}` },
        { key: 'description', text: `  description={${JSON.stringify(v.description)}}` },
        { key: 'top', text: `  topPosition="${v.top}px"` },
        ...(v.leading ? [{ key: 'leading', text: "  leadingAction={{ renderIcon: Delete, onClick: () => {}, label: 'Fechar' }}" }] : []),
        ...(v.progress ? [{ key: 'progress', text: "  progressBar={{ value: 40 } as SheetProps['progressBar']}" }] : []),
        line('  content={<p>Carro, moto ou bicicleta.</p>}'),
        line('>'),
        line('  <div>Mapa</div>'),
        line('</Sheet>'),
      ],
    }),
  props: propTable<SheetProps>()([
    { name: 'children', type: 'nó', default: '—', description: 'O que fica atrás.' },
    { name: 'content', type: 'nó', default: '—', description: 'O que fica na folha.' },
    { name: 'title', type: 'string', default: '—', description: 'Título.' },
    { name: 'description', type: 'string', default: '—', description: 'Texto de apoio.' },
    { name: 'leadingAction', type: 'IconButton', default: '—', description: 'Ação antes do título.' },
    { name: 'trailingAction', type: 'IconButton', default: '—', description: 'Ação depois do título.' },
    { name: 'progressBar', type: 'ProgressBarProps', default: '—', description: 'Barra no lugar do divisor.' },
    { name: 'topPosition', type: 'string', default: "'50vh'", description: 'Altura máxima da folha.' },
    { name: 'draggable', type: 'boolean', default: 'false', description: 'Modo que rola por cima do conteúdo.' },
  ]),
}
export default doc
