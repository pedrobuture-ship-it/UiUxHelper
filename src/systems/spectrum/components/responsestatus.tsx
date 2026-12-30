import { ExecutionTrace, ExecutionTraceItem, ResponseStatus, ResponseStatusPanel, ResponseStatusTitle } from '@react-spectrum/ai'
import { brush, eye, mag, pencil, wand } from '@react-spectrum/ai/loader'
import type { ComponentProps } from 'react'
import { jsx, line, propTable, str, text } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = ComponentProps<typeof ResponseStatus>
type Status = NonNullable<Props['status']>

// Só ícones genéricos: o pacote também traz desenhos de marcas da Adobe, que não usamos.
const loaders = { pencil, brush, mag, wand, eye }

const titles: Record<Status, string> = { pending: 'Lendo o relatório', success: 'Relatório lido', failed: 'Não deu para ler o relatório' }

function Demo({ v }: { v: Partial<Values> }) {
  const status = (v.status ?? 'success') as Status
  return (
    <div className="sp-wide">
      <ResponseStatus key={String(v.defaultExpanded)} status={status} defaultExpanded={v.defaultExpanded as boolean}>
        <ResponseStatusTitle pixelLoader={loaders[(v.loader ?? 'pencil') as keyof typeof loaders]}>{String(v.title || titles[status])}</ResponseStatusTitle>
        {v.steps !== false && (
          <ResponseStatusPanel>
            <ExecutionTrace>
              <ExecutionTraceItem status="success" detail={<span>12 páginas, 3 tabelas.</span>}>
                Abrir o arquivo
              </ExecutionTraceItem>
              <ExecutionTraceItem status={status}>Comparar os meses</ExecutionTraceItem>
            </ExecutionTrace>
          </ResponseStatusPanel>
        )}
      </ResponseStatus>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('status', 'Situação', 'success', [['pending', 'Em andamento'], ['success', 'Concluída'], ['failed', 'Falhou']]),
    txt('title', 'Título', '', { prop: false, hint: 'Vazio usa um texto de acordo com a situação.' }),
    bool('steps', 'Mostrar etapas', true, { prop: false }),
    bool('defaultExpanded', 'Começar aberto'),
    choice('loader', 'Desenho da espera', 'pencil', [['pencil', 'Lápis'], ['brush', 'Pincel'], ['mag', 'Lupa'], ['wand', 'Varinha'], ['eye', 'Olho']], { prop: 'pixelLoader', hint: 'Só aparece em andamento.' }),
  ],
  Preview: ({ values }) => <Demo v={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          ResponseStatus diz <b>em que pé está uma resposta</b> do assistente e guarda, recolhidas, as etapas que ele seguiu. Para o andamento de um envio comum,
          use <b>ProgressBar</b>.
        </>
      }
      sections={[
        {
          title: 'Título conta o que acontece',
          good: { caption: 'Verbo e objeto, atualizado quando termina.', node: <Demo v={{ status: 'success', steps: false }} /> },
          bad: { caption: '“Processando” não informa nada.', node: <Demo v={{ status: 'success', title: 'Processando', steps: false }} /> },
        },
      ]}
      tips={['Quando falhar, diga o que falhou e deixe um caminho para tentar de novo.', 'As etapas são para quem quer conferir: não obrigue a abri-las.']}
    />
  ),
  code: (v) => {
    const status = v.status as Status
    const loader = status === 'pending' ? String(v.loader) : ''
    return example({
      ai: [...(v.steps ? ['ExecutionTrace', 'ExecutionTraceItem'] : []), 'ResponseStatus', ...(v.steps ? ['ResponseStatusPanel'] : []), 'ResponseStatusTitle'],
      extraImports: [!!loader && { key: 'loader', text: `import { ${loader} } from '@react-spectrum/ai/loader'` }],
      body: jsx(
        'ResponseStatus',
        [str('status', status, 'pending'), v.defaultExpanded ? { key: 'defaultExpanded', text: 'defaultExpanded' } : false],
        [
          ...jsx('ResponseStatusTitle', loader ? [{ key: 'loader', text: `pixelLoader={${loader}}` }] : [], [text('title', v.title || titles[status])]),
          ...(v.steps
            ? [
                line('<ResponseStatusPanel>', 'steps'),
                line('  <ExecutionTrace>', 'steps'),
                line('    <ExecutionTraceItem status="success" detail={<span>12 páginas, 3 tabelas.</span>}>', 'steps'),
                line('      Abrir o arquivo', 'steps'),
                line('    </ExecutionTraceItem>', 'steps'),
                line(`    <ExecutionTraceItem status="${status}">Comparar os meses</ExecutionTraceItem>`, 'status'),
                line('  </ExecutionTrace>', 'steps'),
                line('</ResponseStatusPanel>', 'steps'),
              ]
            : []),
        ],
      ),
    })
  },
  props: propTable<Props>()([
    { name: 'status', type: "'pending' | 'success' | 'failed'", default: "'pending'", description: 'Situação da resposta.' },
    { name: 'isExpanded', type: 'boolean', default: '—', description: 'Abre e fecha as etapas, controlado.' },
    { name: 'defaultExpanded', type: 'boolean', default: 'false', description: 'Começa com as etapas abertas.' },
    { name: 'onExpandedChange', type: '(isExpanded: boolean) => void', default: '—', description: 'Avisa quando abre ou fecha.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'ResponseStatusTitle (com pixelLoader) e ResponseStatusPanel.' },
  ]),
}

export default doc
