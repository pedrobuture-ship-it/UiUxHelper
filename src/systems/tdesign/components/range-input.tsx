import { RangeInput, type RangeInputProps } from 'tdesign-react'
import { useState } from 'react'
import { flag, jsx, line, propTable, raw, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { disabledDoc, example, lines, sizeControl, sizeDoc, statusControl, statusDoc, type Status } from '../kit'

function Demo({ values: v }: { values: Values }) {
  const [value, setValue] = useState<RangeInputProps['value']>(['100', '500'])
  return (
    <div className="td-field">
      <RangeInput
        value={value}
        onChange={setValue}
        placeholder={['Mínimo', 'Máximo']}
        separator={v.separator === 'word' ? 'até' : v.separator === 'arrow' ? '→' : '-'}
        label={v.label ? 'Preço:' : undefined}
        suffix={v.suffix ? 'R$' : undefined}
        size={v.size as RangeInputProps['size']}
        status={v.status as Status}
        clearable={v.clearable as boolean}
        borderless={v.borderless as boolean}
        readonly={v.readonly as boolean}
        disabled={v.disabled as boolean}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    sizeControl(),
    statusControl(),
    choice('separator', 'Separador', 'dash', [['dash', '-'], ['word', 'até'], ['arrow', '→']], { prop: 'separator' }),
    bool('label', 'Rótulo dentro', false, { prop: 'label' }),
    bool('suffix', 'Unidade', false, { prop: 'suffix' }),
    bool('clearable', 'Botão de limpar'),
    bool('borderless', 'Sem borda'),
    bool('readonly', 'Somente leitura'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>RangeInput junta <b>o começo e o fim de um intervalo</b> numa caixa só.</>}
      sections={[
        {
          title: 'Um intervalo, um campo',
          good: { caption: 'Os dois extremos lidos juntos.', node: <div className="td-field"><RangeInput defaultValue={['18', '60']} label="Idade:" /></div> },
          bad: { caption: 'Dois valores sem relação não formam um intervalo.', node: <div className="td-field"><RangeInput defaultValue={['Ana', 'Curitiba']} /></div> },
        },
      ]}
      tips={['Para datas e horas, use DateRangePicker e TimeRangePicker, que já trazem o painel.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['RangeInput'],
      extraImports: [line("import { useState } from 'react'"), line("import type { RangeInputProps } from 'tdesign-react'")],
      setup: lines("const [value, setValue] = useState<RangeInputProps['value']>(['100', '500'])"),
      body: jsx('RangeInput', [
        line('value={value}'),
        line('onChange={setValue}'),
        line("placeholder={['Mínimo', 'Máximo']}"),
        raw('separator', v.separator === 'word', 'separator="até"'),
        raw('separator', v.separator === 'arrow', 'separator="→"'),
        raw('label', v.label, 'label="Preço:"'),
        raw('suffix', v.suffix, 'suffix="R$"'),
        str('size', v.size, 'medium'),
        str('status', v.status, 'default'),
        flag('clearable', v.clearable),
        flag('borderless', v.borderless),
        flag('readonly', v.readonly),
        flag('disabled', v.disabled),
      ]),
    }),
  props: propTable<RangeInputProps>()([
    { name: 'value', type: 'Array<string | number>', default: '[]', description: 'Começo e fim (ou defaultValue).' },
    { name: 'placeholder', type: 'string | string[]', default: '—', description: 'Exemplo de cada lado.' },
    { name: 'separator', type: 'TNode', default: "'-'", description: 'Entre os dois.' },
    { name: 'label', type: 'TNode', default: '—', description: 'Rótulo dentro da caixa.' },
    { name: 'suffix', type: 'TNode', default: '—', description: 'Conteúdo no fim.' },
    sizeDoc,
    statusDoc,
    { name: 'clearable', type: 'boolean', default: 'false', description: 'Botão para apagar.' },
    { name: 'borderless', type: 'boolean', default: 'false', description: 'Sem borda.' },
    { name: 'readonly', type: 'boolean', default: 'false', description: 'Mostra sem deixar mudar.' },
    disabledDoc,
    { name: 'onChange', type: '(value, context) => void', default: '—', description: 'Mudou um dos lados.' },
  ]),
}

export default doc
