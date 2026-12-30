import { useState } from 'react'
import { Radio, RadioGroup, type RadioGroupProps } from 'baseui/radio-v2'
import { flag, line, propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, state, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState('pix')
  const hint = values.description ? ['Cai na hora', 'Até três parcelas', 'Pague ao motorista'] : []
  return (
    <RadioGroup
      name="pagamento"
      value={value}
      onChange={(e) => setValue(e.currentTarget.value)}
      align={values.align as RadioGroupProps['align']}
      error={values.error as boolean}
      disabled={values.disabled as boolean}
    >
      <Radio value="pix" description={hint[0]}>Pix</Radio>
      <Radio value="cartao" description={hint[1]}>Cartão</Radio>
      <Radio value="dinheiro" description={hint[2]}>Dinheiro</Radio>
    </RadioGroup>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('align', 'Disposição', 'vertical', [['vertical', 'Coluna'], ['horizontal', 'Linha']]),
    bool('description', 'Descrição', false, { prop: 'description' }),
    bool('error', 'Erro'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="Rádios escolhem uma única opção entre poucas, todas visíveis." tips={['Deixe uma marcada quando houver um padrão sensato.', 'Muitas opções pedem um Select.', 'Estes são os rádios v2 (baseui/radio-v2).']} />,
  code: (v) =>
    example({
      from: 'radio-v2',
      imports: ['Radio', 'RadioGroup'],
      extraImports: [useStateImport],
      setup: [state('value', "'pix'")],
      body: [
        line('<RadioGroup'),
        line('  name="pagamento"'),
        line('  value={value}'),
        line('  onChange={(e) => setValue(e.currentTarget.value)}'),
        ...[v.align !== 'vertical' && { key: 'align', text: '  align="horizontal"' }, !!v.error && { key: 'error', text: '  error' }, !!v.disabled && { key: 'disabled', text: '  disabled' }].filter((l) => !!l),
        line('>'),
        ...[['pix', 'Pix', 'Cai na hora'], ['cartao', 'Cartão', 'Até três parcelas']].map(([value, label, hint]) =>
          line(`  <Radio value="${value}"${flag('description', v.description) ? ` description="${hint}"` : ''}>${label}</Radio>`, 'description'),
        ),
        line('</RadioGroup>'),
      ],
    }),
  props: propTable<RadioGroupProps>()([
    { name: 'value', type: 'string', default: '—', description: 'Opção marcada.' },
    { name: 'onChange', type: '(evento) => void', default: '—', description: 'Mudança.' },
    { name: 'align', type: "'vertical' | 'horizontal'", default: "'vertical'", description: 'Disposição.' },
    { name: 'error', type: 'boolean', default: 'false', description: 'Erro.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa o grupo.' },
    { name: 'name', type: 'string', default: '—', description: 'Nome no formulário.' },
  ]),
}
export default doc
