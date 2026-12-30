import { BrItem, type BrItemProps } from '@govbr-ds/react-components'
import { flag, jsx, line, propTable } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Texto', 'Meus documentos', { prop: 'children' }),
    bool('isButton', 'Clicável', true),
    bool('highlighted', 'Destacado'),
    bool('divider', 'Com divisor'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div style={{ width: '100%', maxWidth: 320, textAlign: 'left' }}>
      <BrItem
        key={`${values.isButton}`}
        isButton={values.isButton as boolean}
        highlighted={values.highlighted as boolean}
        divider={values.divider as boolean}
        disabled={values.disabled as boolean}
      >
        {String(values.label)}
      </BrItem>
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Item é a <b>unidade de uma lista ou menu</b>: texto, ícone e, se for o caso, uma ação.
        </>
      }
      sections={[
        {
          title: 'Ação',
          good: { caption: 'A linha toda responde ao clique.', node: <BrItem isButton>Ver comprovante</BrItem> },
          bad: { caption: 'Só uma palavra clicável no meio do texto.', node: <BrItem>Para ver o comprovante, clique aqui.</BrItem> },
        },
      ]}
      tips={['Se o item leva a outra página, use link.', 'Um destaque por lista.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['BrItem'],
      body: jsx('BrItem', [flag('isButton', v.isButton), flag('highlighted', v.highlighted), flag('divider', v.divider), flag('disabled', v.disabled)], [line(String(v.label).replace(/[<>{}&]/g, ''), 'label')]),
    }),
  props: propTable<BrItemProps>()([
    { name: 'isButton', type: 'boolean', default: 'false', description: 'Comporta-se como botão.' },
    { name: 'link', type: 'string', default: '—', description: 'Transforma em link.' },
    { name: 'highlighted', type: 'boolean', default: 'false', description: 'Fundo destacado.' },
    { name: 'divider', type: 'boolean', default: 'false', description: 'Linha abaixo.' },
    { name: 'subItems', type: 'ReactNode', default: '—', description: 'Itens que se abrem dentro.' },
    { name: 'collapsable', type: 'boolean', default: 'false', description: 'Permite recolher.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa.' },
  ]),
}

export default doc
