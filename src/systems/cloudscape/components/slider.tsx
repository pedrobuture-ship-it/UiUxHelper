import { useState } from 'react'
import Slider, { type SliderProps } from '@cloudscape-design/components/slider'
import { flag, jsx, line, num, propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import FormField from '@cloudscape-design/components/form-field'
import { Field } from '../demo'
import { example, fieldControls, inField, on, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState(50)
  return (
    <Field values={values}>
      <Slider
        value={value}
        onChange={({ detail }) => setValue(detail.value)}
        min={0}
        max={100}
        step={Number(values.step)}
        tickMarks={values.tickMarks as boolean}
        hideFillLine={values.hideFillLine as boolean}
        referenceValues={values.reference ? [25, 50, 75] : undefined}
        valueFormatter={values.unit ? (n) => `${n} GB` : undefined}
        disabled={values.disabled as boolean}
        readOnly={values.readOnly as boolean}
      />
    </Field>
  )
}

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('Armazenamento'),
    choice('step', 'Passo', '10', ['1', '5', '10', '25']),
    bool('tickMarks', 'Marcas em cada passo'),
    bool('reference', 'Valores de referência', true, { prop: 'referenceValues' }),
    bool('unit', 'Valor com unidade', true, { prop: 'valueFormatter' }),
    bool('hideFillLine', 'Sem preenchimento'),
    bool('readOnly', 'Somente leitura'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Ajusta um número dentro de uma <b>faixa definida</b>, como a capacidade de armazenamento.
        </>
      }
      sections={[
        {
          title: 'Faixas grandes',
          good: { caption: 'Faixa curta: arrastar basta.', node: <FormField label="Réplicas"><Slider value={3} min={1} max={5} tickMarks onChange={() => {}} /></FormField> },
          bad: { caption: 'Acertar 3.417 arrastando é quase impossível.', node: <FormField label="Itens"><Slider value={3417} min={0} max={100000} onChange={() => {}} /></FormField> },
        },
      ]}
      tips={['Em faixas grandes ou quando o valor exato importa, ponha um Input (ou Select, se houver passos) ligado ao slider.', 'Ponha o slider dentro de um FormField.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['FormField', 'Slider'],
      extraImports: [useStateImport],
      setup: [line('const [value, setValue] = useState(50)'), line('')],
      body: inField(
        v,
        jsx('Slider', [
          { text: 'value={value}' },
          { text: 'onChange={({ detail }) => setValue(detail.value)}' },
          { text: 'min={0}' },
          { text: 'max={100}' },
          num('step', v.step),
          flag('tickMarks', v.tickMarks),
          on('reference', v.reference, 'referenceValues={[25, 50, 75]}'),
          on('unit', v.unit, 'valueFormatter={(n) => `${n} GB`}'),
          flag('hideFillLine', v.hideFillLine),
          flag('disabled', v.disabled),
          flag('readOnly', v.readOnly),
        ]),
      ),
    }),
  props: propTable<SliderProps>()([
    { name: 'value', type: 'number', default: '—', description: 'Valor atual.' },
    { name: 'onChange', type: '({ detail: { value } }) => void', default: '—', description: 'Ao arrastar.' },
    { name: 'min', type: 'number', default: '—', description: 'Início da faixa.' },
    { name: 'max', type: 'number', default: '—', description: 'Fim da faixa.' },
    { name: 'step', type: 'number', default: '—', description: 'Incremento.' },
    { name: 'tickMarks', type: 'boolean', default: '—', description: 'Marcas nos passos.' },
    { name: 'referenceValues', type: 'ReadonlyArray<number>', default: '—', description: 'Valores escritos na escala.' },
    { name: 'valueFormatter', type: '(value) => string', default: '—', description: 'Formata os números.' },
    { name: 'hideFillLine', type: 'boolean', default: '—', description: 'Sem a linha preenchida.' },
    { name: 'disabled', type: 'boolean', default: '—', description: 'Desativa.' },
    { name: 'readOnly', type: 'boolean', default: '—', description: 'Somente leitura.' },
  ]),
}

export default doc
