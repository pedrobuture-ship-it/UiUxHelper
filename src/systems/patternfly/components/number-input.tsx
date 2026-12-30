import { useState } from 'react'
import { NumberInput, type NumberInputProps } from '@patternfly/react-core'
import { flag, jsx, line, propTable, raw, str } from '../../code'
import { bool, choice, range, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState<number | ''>(2)
  const min = values.limits ? 0 : undefined
  const max = values.limits ? Number(values.max) : undefined
  const clamp = (n: number) => Math.min(max ?? n, Math.max(min ?? n, n))
  return (
    <NumberInput
      value={value}
      min={min}
      max={max}
      unit={String(values.unit) || undefined}
      unitPosition={values.unitPosition as NumberInputProps['unitPosition']}
      widthChars={Number(values.widthChars)}
      validated={values.validated as NumberInputProps['validated']}
      isDisabled={values.isDisabled as boolean}
      inputAriaLabel="Réplicas"
      minusBtnAriaLabel="Diminuir"
      plusBtnAriaLabel="Aumentar"
      onMinus={() => setValue(clamp(Number(value) - 1))}
      onPlus={() => setValue(clamp(Number(value) + 1))}
      onChange={(e) => {
        const text = (e.target as HTMLInputElement).value
        setValue(text === '' ? '' : Number(text))
      }}
      onBlur={() => value !== '' && setValue(clamp(value))}
    />
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('limits', 'Limites', true, { prop: 'min / max' }),
    range('max', 'Máximo', 10, [3, 100, 1]),
    txt('unit', 'Unidade', ''),
    choice('unitPosition', 'Lado da unidade', 'after', [['before', 'Antes'], ['after', 'Depois']]),
    range('widthChars', 'Largura (caracteres)', 3, [2, 10, 1]),
    choice('validated', 'Validação', 'default', [['default', 'Normal'], ['warning', 'Alerta'], ['error', 'Erro']]),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Number input é para <b>quantidades pequenas</b> que se ajustam um passo de cada vez.
        </>
      }
      sections={[
        {
          title: 'Que número',
          good: { caption: 'Uma contagem: réplicas, tentativas.', node: <Demo values={{ limits: true, max: 10, widthChars: 3 }} /> },
          bad: { caption: 'Número de documento não se soma nem se diminui: use Text input.', node: <Demo values={{ limits: false, widthChars: 10 }} /> },
        },
      ]}
      tips={['Dê aria-label aos botões de mais e menos.', 'A largura deve comportar o maior valor esperado.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['NumberInput'],
      extraImports: [useStateImport],
      setup: [line('const [value, setValue] = useState(2)'), line('')],
      body: jsx('NumberInput', [
        { text: 'value={value}' },
        raw('limits', v.limits, `min={0} max={${v.max}}`),
        !!v.unit && str('unit', v.unit),
        str('unitPosition', v.unitPosition, 'after'),
        { key: 'widthChars', text: `widthChars={${v.widthChars}}` },
        str('validated', v.validated, 'default'),
        flag('isDisabled', v.isDisabled),
        { text: 'inputAriaLabel="Réplicas" minusBtnAriaLabel="Diminuir" plusBtnAriaLabel="Aumentar"' },
        { text: 'onMinus={() => setValue(value - 1)}' },
        { text: 'onPlus={() => setValue(value + 1)}' },
        { text: 'onChange={(e) => setValue(Number((e.target as HTMLInputElement).value))}' },
      ]),
    }),
  props: propTable<NumberInputProps>()([
    { name: 'value', type: "number | ''", default: '—', description: 'Valor.' },
    { name: 'onMinus', type: '(event) => void', default: '—', description: 'Botão de menos.' },
    { name: 'onPlus', type: '(event) => void', default: '—', description: 'Botão de mais.' },
    { name: 'onChange', type: '(event) => void', default: '—', description: 'Digitação.' },
    { name: 'min', type: 'number', default: '—', description: 'Desativa o menos ao chegar nele.' },
    { name: 'max', type: 'number', default: '—', description: 'Desativa o mais ao chegar nele.' },
    { name: 'unit', type: 'ReactNode', default: '—', description: 'Unidade ao lado.' },
    { name: 'unitPosition', type: "'before' | 'after'", default: "'after'", description: 'Lado da unidade.' },
    { name: 'widthChars', type: 'number', default: '—', description: 'Largura em caracteres.' },
    { name: 'validated', type: "'default' | 'warning' | 'error' | 'success'", default: "'default'", description: 'Validação.' },
    { name: 'isDisabled', type: 'boolean', default: '—', description: 'Desativa.' },
  ]),
}

export default doc
