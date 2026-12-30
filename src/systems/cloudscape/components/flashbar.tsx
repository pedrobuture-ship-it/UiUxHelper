import Flashbar, { type FlashbarProps } from '@cloudscape-design/components/flashbar'
import Button from '@cloudscape-design/components/button'
import { useState } from 'react'
import { line, propTable } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on, useStateImport } from '../kit'

const texts: Record<string, string> = {
  success: 'Fila pedidos criada.',
  info: 'A manutenção começa às 22h.',
  warning: 'A fila pedidos está quase cheia.',
  error: 'Não foi possível excluir a fila testes.',
  'in-progress': 'Criando a fila pedidos…',
}

function Demo({ values }: { values: Values }) {
  const [closed, setClosed] = useState<number[]>([])
  const type = String(values.type)
  const items: FlashbarProps.MessageDefinition[] = Array.from({ length: Number(values.count) || 1 }, (_, i) => i)
    .filter((i) => !closed.includes(i))
    .map((i) => ({
      id: String(i),
      type: (type === 'in-progress' ? 'in-progress' : type) as FlashbarProps.Type,
      loading: values.loading as boolean,
      content: i ? `${texts[type]} (${i + 1})` : texts[type],
      dismissible: values.dismissible as boolean,
      dismissLabel: 'Fechar aviso',
      onDismiss: () => setClosed([...closed, i]),
      action: values.action ? <Button>Ver fila</Button> : undefined,
    }))
  return (
    <div className="cs-wide">
      {items.length ? <Flashbar items={items} stackItems={values.stackItems as boolean} /> : <Button onClick={() => setClosed([])}>Mostrar de novo</Button>}
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('type', 'Tipo', 'success', [
      ['success', 'Sucesso', 'Tarefa concluída.'],
      ['info', 'Informação', 'Aviso geral.'],
      ['warning', 'Atenção', 'Pede cuidado.'],
      ['error', 'Erro', 'Tarefa falhou.'],
      ['in-progress', 'Em andamento', 'Ainda acontecendo.'],
    ]),
    range('count', 'Quantas mensagens', 1, [1, 4, 1], { prop: 'items' }),
    bool('stackItems', 'Empilhar'),
    bool('dismissible', 'Pode fechar', true, { prop: 'items' }),
    bool('loading', 'Girando', false, { prop: 'items' }),
    bool('action', 'Botão de ação', false, { prop: 'items' }),
  ],
  Preview: ({ values }) => <Demo key={`${values.count}`} values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Notificações sobre o <b>andamento de tarefas</b>, no topo da página: sucesso, erro, em andamento e informação.
        </>
      }
      sections={[
        {
          title: 'Muitas mensagens',
          good: { caption: 'Empilhadas, ocupam pouco espaço.', node: <Demo values={{ type: 'success', count: 3, stackItems: true, dismissible: true }} /> },
          bad: { caption: 'Soltas, empurram o conteúdo para baixo.', node: <Demo values={{ type: 'success', count: 3, dismissible: true }} /> },
        },
      ]}
      tips={['Mantenha a mensagem nas páginas relacionadas até a pessoa fechá-la.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Flashbar', ...(v.action ? ['Button'] : [])],
      extraImports: [useStateImport],
      setup: ['const [open, setOpen] = useState(true)'],
      body: [
        '<Flashbar',
        on('stackItems', v.stackItems, '  stackItems'),
        '  items={!open ? [] : [{',
        "    id: 'fila',",
        line(`    type: '${v.type}',`, 'type'),
        line(`    content: '${texts[String(v.type)]}',`, 'type'),
        on('loading', v.loading, '    loading: true,'),
        on('dismissible', v.dismissible, '    dismissible: true,'),
        on('dismissible', v.dismissible, "    dismissLabel: 'Fechar aviso',"),
        on('dismissible', v.dismissible, '    onDismiss: () => setOpen(false),'),
        on('action', v.action, '    action: <Button>Ver fila</Button>,'),
        Number(v.count) > 1 ? line(`  }, ...[${Array.from({ length: Number(v.count) - 1 }, (_, i) => i + 2).join(', ')}].map((n) => ({ id: String(n), type: 'info' as const, content: \`Aviso \${n}\` }))]}`, 'count') : '  }]}',
        '/>',
      ],
    }),
  props: propTable<FlashbarProps>()([
    { name: 'items', type: 'ReadonlyArray<{ id; type; header; content; dismissible; onDismiss; loading; action }>', default: '—', description: 'As mensagens.' },
    { name: 'stackItems', type: 'boolean', default: '—', description: 'Junta várias numa pilha.' },
    { name: 'i18nStrings', type: 'FlashbarProps.I18nStrings', default: '—', description: 'Textos da pilha; o I18nProvider já traz.' },
  ]),
}

export default doc
