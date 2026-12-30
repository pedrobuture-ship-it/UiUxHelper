import { ActionMenu, type ActionMenuProps, MenuItem } from '@react-spectrum/s2'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, select } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, sizes, type Size } from '../kit'

type Props = ActionMenuProps<object>

const toProps = (v: Values): Omit<Props, 'children'> => ({
  size: v.size as Props['size'],
  menuSize: v.menuSize as Size,
  isQuiet: v.isQuiet as boolean,
  isDisabled: v.isDisabled as boolean,
  align: v.align as Props['align'],
  direction: v.direction as Props['direction'],
})

const items = [
  ['editar', 'Editar'],
  ['duplicar', 'Duplicar'],
  ['excluir', 'Excluir'],
] as const

const children = items.map(([id, label]) => (
  <MenuItem key={id} id={id}>
    {label}
  </MenuItem>
))

const doc: ComponentDoc = {
  controls: [
    select('size', 'Tamanho do botão', 'M', [['XS', 'PP'], ['S', 'P'], ['M', 'M'], ['L', 'G'], ['XL', 'GG']]),
    { ...sizes(), key: 'menuSize', label: 'Tamanho do menu' },
    bool('isQuiet', 'Discreto'),
    choice('align', 'Alinhamento', 'start', [['start', 'Início'], ['end', 'Fim']]),
    select('direction', 'Direção', 'bottom', [['bottom', 'Abaixo'], ['top', 'Acima'], ['start', 'No início'], ['end', 'No fim']]),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <ActionMenu aria-label="Mais ações do arquivo" {...toProps(values)}>
      {children}
    </ActionMenu>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          ActionMenu é o atalho para <b>"mais ações"</b>: um ActionButton com reticências que abre um Menu.
        </>
      }
      sections={[
        {
          title: 'O que vai dentro',
          good: { caption: 'Ações secundárias do mesmo objeto.', node: <ActionMenu aria-label="Mais ações">{children}</ActionMenu> },
          bad: {
            caption: 'Uma ação só escondida num menu: mostre o botão.',
            node: (
              <ActionMenu aria-label="Mais ações">
                <MenuItem>Salvar</MenuItem>
              </ActionMenu>
            ),
          },
        },
      ]}
      tips={['Dê um aria-label que diga a que o menu se refere.', 'Use o mesmo tamanho no botão e no menu.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['ActionMenu', 'MenuItem'],
      body: jsx(
        'ActionMenu',
        [
          line('aria-label="Mais ações do arquivo"'),
          line('onAction={(id) => console.log(id)}'),
          str('size', v.size, 'M'),
          str('menuSize', v.menuSize, 'M'),
          str('align', v.align, 'start'),
          str('direction', v.direction, 'bottom'),
          flag('isQuiet', v.isQuiet),
          flag('isDisabled', v.isDisabled),
        ],
        items.map(([id, label]) => line(`<MenuItem id="${id}">${label}</MenuItem>`)),
      ),
    }),
  props: propTable<Props>()([
    { name: 'onAction', type: '(key: Key) => void', default: '—', description: 'Chamado com o id do item escolhido.' },
    { name: 'items', type: 'Iterable<T>', default: '—', description: 'Itens, para montar o menu a partir de dados.' },
    { name: 'disabledKeys', type: 'Iterable<Key>', default: '—', description: 'Itens desativados.' },
    { name: 'size', type: "'XS' | 'S' | 'M' | 'L' | 'XL'", default: "'M'", description: 'Tamanho do botão.' },
    { name: 'menuSize', type: "'S' | 'M' | 'L' | 'XL'", default: "'M'", description: 'Tamanho do menu.' },
    { name: 'align', type: "'start' | 'end'", default: "'start'", description: 'Alinhamento do menu com o botão.' },
    { name: 'direction', type: "'bottom' | 'top' | 'left' | 'right' | 'start' | 'end'", default: "'bottom'", description: 'Lado em que o menu abre.' },
    { name: 'isQuiet', type: 'boolean', default: 'false', description: 'Botão sem fundo.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa o botão.' },
  ]),
}

export default doc
