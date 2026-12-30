import { BrDivider, BrItem, BrList, type BrListProps } from '@govbr-ds/react-components'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, range, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const items = ['Meus pedidos', 'Meus documentos', 'Mensagens', 'Preferências', 'Sair']

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Título', 'Sua área'),
    range('count', 'Itens', 3, [2, 5, 1], { prop: false }),
    bool('dividers', 'Divisores', true, { prop: false }),
    bool('horizontal', 'Na horizontal'),
  ],
  Preview: ({ values }) => (
    <div style={{ width: '100%', maxWidth: values.horizontal ? 520 : 300, textAlign: 'left' }}>
      <BrList title={String(values.title) || undefined} horizontal={values.horizontal as boolean}>
        {items.slice(0, Number(values.count)).map((item, i) => (
          <div key={item} style={values.horizontal ? { display: 'contents' } : undefined}>
            {!!values.dividers && i > 0 && <BrDivider vertical={values.horizontal as boolean} />}
            <BrItem isButton>{item}</BrItem>
          </div>
        ))}
      </BrList>
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Lista empilha <b>itens parecidos</b> para ler e escolher.
        </>
      }
      sections={[
        {
          title: 'Consistência',
          good: {
            caption: 'Mesmo formato em todos.',
            node: (
              <BrList>
                <BrItem>Protocolo 001 · Em análise</BrItem>
                <BrItem>Protocolo 002 · Aprovado</BrItem>
              </BrList>
            ),
          },
          bad: {
            caption: 'Cada linha de um jeito dificulta comparar.',
            node: (
              <BrList>
                <BrItem>001 (análise)</BrItem>
                <BrItem>Aprovado o pedido de número dois.</BrItem>
              </BrList>
            ),
          },
        },
      ]}
      tips={['Ordene por algo que faça sentido: data, nome ou situação.']}
    />
  ),
  code: (v) =>
    example({
      imports: v.dividers ? ['BrDivider', 'BrItem', 'BrList'] : ['BrItem', 'BrList'],
      body: jsx(
        'BrList',
        [!!v.title && str('title', v.title), flag('horizontal', v.horizontal)],
        items.slice(0, Number(v.count)).flatMap((item, i) => [
          ...(v.dividers && i > 0 ? [line(v.horizontal ? '<BrDivider vertical />' : '<BrDivider />', 'dividers')] : []),
          line(`<BrItem isButton>${item}</BrItem>`, !v.dividers && i === 1 ? 'dividers' : 'count'),
        ]),
      ),
    }),
  props: propTable<BrListProps>()([
    { name: 'title', type: 'string', default: '—', description: 'Título da lista.' },
    { name: 'horizontal', type: 'boolean', default: 'false', description: 'Itens lado a lado.' },
    { name: 'expanded', type: 'boolean', default: '—', description: 'Estado, quando recolhível.' },
    { name: 'hidden', type: 'boolean', default: 'false', description: 'Esconde a lista.' },
  ]),
}

export default doc
