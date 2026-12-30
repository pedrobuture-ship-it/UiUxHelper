import { ComboButton, MenuItem, type ComboButtonProps } from '@carbon/react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

function Demo({ values }: { values: Values }) {
  return (
    <ComboButton label={String(values.label)} size={values.size as ComboButtonProps['size']} disabled={values.disabled as boolean}>
      <MenuItem label="Salvar como rascunho" />
      <MenuItem label="Salvar e enviar" />
      <MenuItem label="Salvar como modelo" />
    </ComboButton>
  )
}

const doc: ComponentDoc = {
  controls: [txt('label', 'Ação principal', 'Salvar'), choice('size', 'Tamanho', 'lg', ['sm', 'md', 'lg']), bool('disabled', 'Desativado')],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro="Uma ação principal e um menu com variações dela. É o 'botão dividido' do Carbon."
      sections={[
        {
          title: 'O que vai no menu',
          good: { caption: 'Variações de Salvar.', node: <Demo values={{ label: 'Salvar', size: 'md' }} /> },
          bad: { caption: 'Se não há ação principal, use MenuButton.', node: <Demo values={{ label: 'Opções', size: 'md' }} /> },
        },
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['ComboButton', 'MenuItem'],
      body: jsx('ComboButton', [str('label', v.label), str('size', v.size, 'lg'), flag('disabled', v.disabled)], [line('<MenuItem label="Salvar como rascunho" />'), line('<MenuItem label="Salvar e enviar" />')]),
    }),
  props: propTable<ComboButtonProps>()([
    { name: 'label', type: 'string', default: 'obrigatório', description: 'Texto da ação principal.' },
    { name: 'onClick', type: 'MouseEventHandler', default: '—', description: 'Clique na ação principal.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'lg'", description: 'Altura.' },
    { name: 'menuAlignment', type: 'string', default: "'bottom'", description: 'Onde o menu abre. Ele é montado no document.body.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa o conjunto.' },
  ]),
}
export default doc
