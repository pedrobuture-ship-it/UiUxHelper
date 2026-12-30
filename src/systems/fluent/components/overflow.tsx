import {
  Button,
  Menu,
  MenuItem,
  MenuList,
  MenuPopover,
  MenuTrigger,
  Overflow,
  OverflowItem,
  useIsOverflowItemVisible,
  useOverflowMenu,
  type OverflowProps,
} from '@fluentui/react-components'
import { MoreHorizontalRegular } from '@fluentui/react-icons'
import { choice, range } from '../../controls'
import { example, jsx, line, propTable, str } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'

const actions = ['Editar', 'Duplicar', 'Compartilhar', 'Imprimir', 'Arquivar', 'Excluir']

function Hidden({ id }: { id: string }) {
  return useIsOverflowItemVisible(id) ? null : <MenuItem>{id}</MenuItem>
}

function More() {
  const { ref, isOverflowing, overflowCount } = useOverflowMenu<HTMLButtonElement>()
  if (!isOverflowing) return null
  return (
    <Menu>
      <MenuTrigger disableButtonEnhancement>
        <Button ref={ref} icon={<MoreHorizontalRegular />} aria-label={`Mais ${overflowCount} ações`}>
          +{overflowCount}
        </Button>
      </MenuTrigger>
      <MenuPopover>
        <MenuList>
          {actions.map((a) => (
            <Hidden key={a} id={a} />
          ))}
        </MenuList>
      </MenuPopover>
    </Menu>
  )
}

function Demo({ values }: { values: Values }) {
  return (
    <div className="bounds" style={{ width: Number(values.width), maxWidth: '100%', padding: 8 }}>
      <Overflow overflowDirection={values.overflowDirection as OverflowProps['overflowDirection']} minimumVisible={Number(values.minimumVisible)}>
        <div style={{ display: 'flex', flexWrap: 'nowrap', gap: 4, overflow: 'hidden', minWidth: 0 }}>
          {actions.map((a) => (
            <OverflowItem key={a} id={a}>
              <Button>{a}</Button>
            </OverflowItem>
          ))}
          <More />
        </div>
      </Overflow>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    range('width', 'Largura da barra', 340, [140, 640, 20], { prop: false, hint: 'Diminua e veja os botões irem para o menu.' }),
    choice('overflowDirection', 'Esconder a partir do', 'end', [['end', 'Fim'], ['start', 'Começo']]),
    choice('minimumVisible', 'Mínimo visível', '0', ['0', '2', '3']),
  ],

  Preview: ({ values }) => <Demo key={`${values.overflowDirection}-${values.minimumVisible}`} values={values} />,

  Usage: () => (
    <Usage
      intro={
        <>
          Não é um componente visual: <b>detecta o que não cabe</b> numa linha e permite mandar o resto para um
          menu. Serve para Toolbar, abas, breadcrumb e tags.
        </>
      }
      tips={[
        'Deixe visíveis as ações mais usadas (priority no OverflowItem).',
        'O botão do menu deve dizer quantos itens guarda.',
        'O contêiner precisa impedir a quebra de linha.',
      ]}
    />
  ),

  code: (v) =>
    example({
      imports: ['Button', 'Overflow', 'OverflowItem'],
      body: jsx(
        'Overflow',
        [str('overflowDirection', v.overflowDirection, 'end'), Number(v.minimumVisible) > 0 && { key: 'minimumVisible', text: `minimumVisible={${v.minimumVisible}}` }],
        [
          line(`<div style={{ display: 'flex', flexWrap: 'nowrap', width: ${v.width} }}>`, 'width'),
          ...actions.slice(0, 3).map((a) => line(`  <OverflowItem id="${a}"><Button>${a}</Button></OverflowItem>`)),
          line('  {/* o menu usa useOverflowMenu() e useIsOverflowItemVisible(id) */}'),
          line('</div>'),
        ],
      ),
    }),

  props: propTable<OverflowProps>()([
    { name: 'overflowDirection', type: "'end' | 'start'", default: "'end'", description: 'De que lado os itens somem.' },
    { name: 'overflowAxis', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Direção medida.' },
    { name: 'minimumVisible', type: 'number', default: '0', description: 'Itens que nunca somem.' },
    { name: 'padding', type: 'number', default: '10', description: 'Folga reservada no fim.' },
    { name: 'onOverflowChange', type: '(ev, data) => void', default: '—', description: 'Chamado quando muda o que cabe.' },
  ]),
}

export default doc
