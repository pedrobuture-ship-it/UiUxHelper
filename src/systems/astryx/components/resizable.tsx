import { Layout, LayoutContent, LayoutPanel } from '@astryxdesign/core/Layout'
import { ResizeHandle, useResizable, type ResizeHandleProps } from '@astryxdesign/core/Resizable'
import { jsx, line, propTable } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

function Demo({ values }: { values: Values }) {
  const panel = useResizable({ defaultSize: 160, minSize: Number(values.minSize), maxSize: 300, collapsible: values.collapsible as boolean })
  return (
    <div className="ax-box">
      <div style={{ height: 220 }}>
        <Layout
          height="fill"
          padding={3}
          start={
            <>
              <LayoutPanel resizable={panel.props} label="Arquivos">
                {Math.round(panel.size)} px
              </LayoutPanel>
              <ResizeHandle resizable={panel.props} label="Largura do painel" hasDivider={values.hasDivider as boolean} isDisabled={values.isDisabled as boolean} />
            </>
          }
          content={<LayoutContent>Arraste a divisória ou use as setas do teclado.</LayoutContent>}
        />
      </div>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    range('minSize', 'Largura mínima', 100, [60, 160, 20], { prop: 'minSize' }),
    bool('collapsible', 'Pode recolher'),
    bool('hasDivider', 'Linha', true),
    bool('isDisabled', 'Desativado'),
    choice('note', 'Lembrar o tamanho', 'no', [['no', 'Não'], ['yes', 'Sim', 'autoSaveId guarda no navegador.']], { prop: 'autoSaveId' }),
  ],
  Preview: ({ values }) => <Demo key={`${values.minSize}-${values.collapsible}`} values={values} />,
  Usage: () => (
    <Usage
      intro={<>Resizable deixa a pessoa <b>ajustar a largura (ou altura) de um painel</b> arrastando a divisória.</>}
      sections={[
        {
          title: 'Limites',
          good: { caption: 'Mínimo que ainda deixa ler.', node: <div>▌Arquivos (160 px) ┃ editor</div> },
          bad: { caption: 'Mínimo pequeno demais esmaga o conteúdo; para sumir, use collapsible.', node: <div>▌A… ┃ editor</div> },
        },
      ]}
      tips={['O gancho useResizable entrega props para o painel e para a alça.', 'Dê um label à alça: ela é focável.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Layout', 'LayoutContent', 'LayoutPanel', 'ResizeHandle', 'useResizable'],
      setup: [
        line(`const panel = useResizable({ defaultSize: 160, minSize: ${v.minSize}, maxSize: 300${v.collapsible ? ', collapsible: true' : ''}${v.note === 'yes' ? ", autoSaveId: 'arquivos'" : ''} })`, v.note === 'yes' ? 'note' : 'minSize'),
        '',
      ],
      body: jsx('Layout', [
        line('start={'),
        line('  <>'),
        line('    <LayoutPanel resizable={panel.props} label="Arquivos">Arquivos</LayoutPanel>'),
        line(`    <ResizeHandle resizable={panel.props} label="Largura do painel"${v.hasDivider ? ' hasDivider' : ''}${v.isDisabled ? ' isDisabled' : ''} />`, v.isDisabled ? 'isDisabled' : 'hasDivider'),
        line('  </>'),
        line('}'),
        line('content={<LayoutContent>Conteúdo</LayoutContent>}'),
      ]),
    }),
  props: propTable<ResizeHandleProps>()([
    { name: 'resizable', type: 'useResizable().props', default: '—', description: 'Liga a alça ao painel.' },
    { name: 'label', type: 'string', default: '—', description: 'Nome da alça.' },
    { name: 'direction', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Eixo.' },
    { name: 'hasDivider', type: 'boolean', default: 'false', description: 'Linha visível.' },
    { name: 'isReversed', type: 'boolean', default: 'false', description: 'Painel depois da alça.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Trava o tamanho.' },
  ]),
}

export default doc
