import { FormControl, Select } from '@primer/react'
import type { ComponentProps } from 'react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = ComponentProps<typeof Select>

const doc: ComponentDoc = {
  controls: [
    choice('size', 'Tamanho', 'medium', [['small', 'P'], ['medium', 'M'], ['large', 'G']]),
    bool('placeholder', 'Sem escolha inicial', true, { prop: 'placeholder' }),
    bool('groups', 'Opções em grupos', false, { prop: false }),
    choice('status', 'Validação', 'nenhum', [['nenhum', 'Nenhuma'], ['success', 'Sucesso'], ['error', 'Erro']], { prop: 'validationStatus' }),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <FormControl>
      <FormControl.Label>Licença</FormControl.Label>
      <Select
        key={String(values.placeholder)}
        size={values.size as Props['size']}
        placeholder={values.placeholder ? 'Escolha uma licença' : undefined}
        validationStatus={values.status === 'nenhum' ? undefined : (values.status as Props['validationStatus'])}
        disabled={values.disabled as boolean}
      >
        {values.groups ? (
          <>
            <Select.OptGroup label="Permissivas">
              <Select.Option value="mit">MIT</Select.Option>
              <Select.Option value="apache">Apache 2.0</Select.Option>
            </Select.OptGroup>
            <Select.OptGroup label="Copyleft">
              <Select.Option value="gpl">GPL 3.0</Select.Option>
            </Select.OptGroup>
          </>
        ) : (
          <>
            <Select.Option value="mit">MIT</Select.Option>
            <Select.Option value="apache">Apache 2.0</Select.Option>
            <Select.Option value="gpl">GPL 3.0</Select.Option>
          </>
        )}
      </Select>
    </FormControl>
  ),
  Usage: () => <Usage intro="O select nativo do navegador, com o visual do Primer. Uma escolha numa lista curta." tips={['Até umas poucas opções, RadioGroup deixa tudo à vista.', 'Muitas opções ou busca: SelectPanel ou Autocomplete.']} />,
  code: (v) =>
    example({
      imports: ['FormControl', 'Select'],
      body: jsx('FormControl', [], [
        line('<FormControl.Label>Licença</FormControl.Label>'),
        ...jsx('Select', [str('size', v.size, 'medium'), !!v.placeholder && { key: 'placeholder', text: 'placeholder="Escolha uma licença"' }, str('status', v.status, 'nenhum', 'validationStatus'), flag('disabled', v.disabled)], v.groups
          ? [line('<Select.OptGroup label="Permissivas">', 'groups'), line('  <Select.Option value="mit">MIT</Select.Option>'), line('</Select.OptGroup>', 'groups')]
          : [line('<Select.Option value="mit">MIT</Select.Option>'), line('<Select.Option value="apache">Apache 2.0</Select.Option>')]),
      ]),
    }),
  props: propTable<Props>()([
    { name: 'placeholder', type: 'string', default: '—', description: 'Opção vazia inicial.' },
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", description: 'Altura.' },
    { name: 'validationStatus', type: "'error' | 'success'", default: '—', description: 'Cor da borda.' },
    { name: 'block', type: 'boolean', default: 'false', description: 'Ocupa a largura.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa.' },
  ]),
}
export default doc
