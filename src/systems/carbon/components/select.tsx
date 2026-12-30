import { Select, SelectItem, SelectItemGroup } from '@carbon/react'
import type { ComponentProps } from 'react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = ComponentProps<typeof Select>

const doc: ComponentDoc = {
  controls: [txt('labelText', 'Rótulo', 'Fuso horário'), choice('size', 'Tamanho', 'md', ['sm', 'md', 'lg']), bool('grouped', 'Com grupos', false, { prop: false }), bool('inline', 'Rótulo ao lado'), bool('invalid', 'Erro'), bool('disabled', 'Desativado')],
  Preview: ({ values }) => (
    <div style={{ width: values.inline ? 400 : 280, maxWidth: '100%' }}>
      <Select id="carbon-select" labelText={String(values.labelText)} size={values.size as Props['size']} inline={values.inline as boolean} invalid={values.invalid as boolean} invalidText="Escolha um fuso" disabled={values.disabled as boolean}>
        {values.grouped ? (
          <>
            <SelectItemGroup label="Brasil">
              <SelectItem value="sp" text="São Paulo (UTC−3)" />
              <SelectItem value="mn" text="Manaus (UTC−4)" />
            </SelectItemGroup>
            <SelectItemGroup label="Europa">
              <SelectItem value="lx" text="Lisboa (UTC+0)" />
            </SelectItemGroup>
          </>
        ) : (
          <>
            <SelectItem value="sp" text="São Paulo (UTC−3)" />
            <SelectItem value="mn" text="Manaus (UTC−4)" />
            <SelectItem value="lx" text="Lisboa (UTC+0)" />
          </>
        )}
      </Select>
    </div>
  ),
  Usage: () => <Usage intro="A lista nativa do navegador, com a aparência do Carbon. Ótima em formulários e no celular." tips={['Para marcar várias ou buscar, use MultiSelect ou ComboBox.', 'Com duas ou três opções, RadioButton mostra tudo de uma vez.']} />,
  code: (v) => example({ imports: ['Select', 'SelectItem', ...(v.grouped ? ['SelectItemGroup'] : [])], body: jsx('Select', [{ text: 'id="fuso"' }, str('labelText', v.labelText), str('size', v.size, 'md'), flag('inline', v.inline), v.invalid ? { key: 'invalid', text: 'invalid invalidText="Escolha um fuso"' } : false, flag('disabled', v.disabled)], v.grouped ? [line('<SelectItemGroup label="Brasil">', 'grouped'), line('  <SelectItem value="sp" text="São Paulo" />'), line('</SelectItemGroup>', 'grouped')] : [line('<SelectItem value="sp" text="São Paulo" />')]) }),
  props: propTable<Props>()([
    { name: 'labelText', type: 'ReactNode', default: '—', description: 'Rótulo.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Altura.' },
    { name: 'inline', type: 'boolean', default: 'false', description: 'Rótulo ao lado.' },
    { name: 'invalid', type: 'boolean', default: 'false', description: 'Estado de erro.' },
    { name: 'onChange', type: 'ChangeEventHandler', default: '—', description: 'Ao escolher.' },
  ]),
}
export default doc
