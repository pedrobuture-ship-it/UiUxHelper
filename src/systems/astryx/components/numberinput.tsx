import { useState } from 'react'
import { NumberInput, type NumberInputProps } from '@astryxdesign/core/NumberInput'
import { flag, jsx, line, num, propTable, str } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, fieldControls, fieldDocs, fieldLines, fieldProps, sizes, useStateImport, type Size } from '../kit'

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState<number | null>(2)
  return (
    <div className="ax-narrow">
      <NumberInput
        {...fieldProps(values)}
        value={value}
        onChange={setValue}
        size={values.size as Size}
        min={0}
        max={Number(values.max)}
        units={String(values.units) || undefined}
        hasNumberSteppers={values.hasNumberSteppers as boolean}
        isIntegerOnly={values.isIntegerOnly as boolean}
        hasClear={values.hasClear as boolean}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('Ingressos', 'No máximo os do limite.'),
    range('max', 'Máximo', 10, [5, 100, 5]),
    choice('units', 'Unidade', '', [['', 'Sem'], ['un.', 'un.'], ['kg', 'kg'], ['%', '%']]),
    sizes(),
    bool('hasNumberSteppers', 'Botões de mais e menos', true),
    bool('isIntegerOnly', 'Só inteiros', true),
    bool('hasClear', 'Botão de limpar'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>NumberInput é para <b>quantidades e medidas</b>, com mínimo, máximo e passo.</>}
      sections={[
        {
          title: 'O que é número',
          good: { caption: 'Quantidade, com unidade.', node: <NumberInput label="Peso" units="kg" value={12} onChange={() => {}} /> },
          bad: { caption: 'CEP, CPF e telefone são texto, não se somam.', node: <NumberInput label="CEP" value={70040010} onChange={() => {}} /> },
        },
      ]}
      tips={['Em áreas roláveis, desligue isWheelEnabled para a roda não mudar o valor.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['NumberInput'],
      extraImports: [useStateImport],
      setup: ['const [value, setValue] = useState<number | null>(2)', ''],
      body: jsx('NumberInput', [
        ...fieldLines(v),
        line('value={value}'),
        line('onChange={setValue}'),
        line('min={0}'),
        num('max', v.max),
        str('units', v.units, ''),
        str('size', v.size, 'md'),
        flag('hasNumberSteppers', v.hasNumberSteppers),
        flag('isIntegerOnly', v.isIntegerOnly),
        flag('hasClear', v.hasClear),
      ]),
    }),
  props: propTable<NumberInputProps>()([
    ...fieldDocs,
    { name: 'value', type: 'number | null', default: '—', description: 'Valor (controlado).' },
    { name: 'onChange', type: '(value: number) => void', default: '—', description: 'Chamado ao confirmar (Enter, saída ou botões).' },
    { name: 'min', type: 'number', default: '—', description: 'Menor valor.' },
    { name: 'max', type: 'number', default: '—', description: 'Maior valor.' },
    { name: 'step', type: 'number', default: '1', description: 'Passo das setas e botões.' },
    { name: 'units', type: 'string', default: '—', description: 'Unidade no fim do campo.' },
    { name: 'hasNumberSteppers', type: 'boolean', default: 'false', description: 'Botões de mais e menos (com mouse).' },
    { name: 'isIntegerOnly', type: 'boolean', default: 'false', description: 'Recusa casas decimais.' },
    { name: 'formatValue', type: '(value) => string', default: '—', description: 'Formato quando o campo não está em foco.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Altura.' },
  ]),
}

export default doc
