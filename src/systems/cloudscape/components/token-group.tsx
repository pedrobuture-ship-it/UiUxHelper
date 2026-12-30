import TokenGroup, { type TokenGroupProps } from '@cloudscape-design/components/token-group'
import { useState } from 'react'
import { line, propTable } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on, useStateImport } from '../kit'

const names = ['pedidos', 'pagamentos', 'avisos', 'relatórios', 'auditoria', 'testes']

function Demo({ values }: { values: Values }) {
  const [removed, setRemoved] = useState<string[]>([])
  return (
    <div className="cs-field">
      <TokenGroup
        items={names
          .filter((n) => !removed.includes(n))
          .map((n) => ({ label: n, dismissLabel: `Remover ${n}`, description: values.description ? 'fila' : undefined }))}
        alignment={values.alignment as TokenGroupProps['alignment']}
        limit={Number(values.limit) || undefined}
        readOnly={values.readOnly as boolean}
        onDismiss={({ detail }) => setRemoved([...removed, names.filter((n) => !removed.includes(n))[detail.itemIndex]])}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('alignment', 'Direção', 'horizontal', [
      ['horizontal', 'Lado a lado', 'Quebra em linhas.'],
      ['vertical', 'Empilhados', 'Um por linha.'],
    ]),
    range('limit', 'Limite à vista', 4, [0, 6, 1], { hint: '0 mostra todos.' }),
    bool('description', 'Descrição', false, { prop: 'items' }),
    bool('readOnly', 'Só leitura'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Um conjunto de tokens, como os <b>itens escolhidos</b> num filtro ou num formulário.
        </>
      }
      sections={[
        {
          title: 'Muitos itens',
          good: { caption: 'Um limite recolhe o excesso.', node: <Demo values={{ alignment: 'horizontal', limit: 3 }} /> },
          bad: { caption: 'Todos empilhados empurram o resto da tela.', node: <Demo values={{ alignment: 'vertical', description: true }} /> },
        },
      ]}
      tips={['Os tokens do grupo devem ser do mesmo tipo e mostrar os mesmos dados.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['TokenGroup'],
      extraImports: [useStateImport],
      setup: [
        'const [items, setItems] = useState([',
        `  { label: 'pedidos', dismissLabel: 'Remover pedidos'${v.description ? ", description: 'fila'" : ''} },`,
        `  { label: 'avisos', dismissLabel: 'Remover avisos'${v.description ? ", description: 'fila'" : ''} },`,
        '])',
      ],
      body: [
        '<TokenGroup',
        '  items={items}',
        on('alignment', v.alignment !== 'horizontal', `  alignment="${v.alignment}"`),
        on('limit', Number(v.limit) > 0, `  limit={${v.limit}}`),
        v.readOnly ? line('  readOnly', 'readOnly') : false,
        '  onDismiss={({ detail }) => setItems(items.filter((_, i) => i !== detail.itemIndex))}',
        '/>',
      ],
    }),
  props: propTable<TokenGroupProps>()([
    { name: 'items', type: 'ReadonlyArray<{ label; dismissLabel; description; iconName; tags; disabled }>', default: '[]', description: 'Os tokens.' },
    { name: 'onDismiss', type: '({ detail: { itemIndex } }) => void', default: '—', description: 'Remover um.' },
    { name: 'alignment', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Direção.' },
    { name: 'limit', type: 'number', default: '—', description: 'Quantos aparecem antes de "mostrar mais".' },
    { name: 'readOnly', type: 'boolean', default: '—', description: 'Só leitura.' },
    { name: 'disableOuterPadding', type: 'boolean', default: '—', description: 'Sem margem externa.' },
  ]),
}

export default doc
