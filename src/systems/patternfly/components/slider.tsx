import { useState } from 'react'
import { Slider, type SliderProps } from '@patternfly/react-core'
import { flag, jsx, line, propTable, raw } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, useStateImport } from '../kit'

const steps = [
  { value: 0, label: 'P' },
  { value: 33, label: 'M' },
  { value: 66, label: 'G' },
  { value: 100, label: 'GG' },
]

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState(40)
  return (
    <Slider
      value={value}
      step={values.discrete ? undefined : Number(values.step)}
      customSteps={values.discrete ? steps : undefined}
      showTicks={values.showTicks as boolean}
      showBoundaries={values.showBoundaries as boolean}
      isInputVisible={values.isInputVisible as boolean}
      inputValue={value}
      inputLabel={values.isInputVisible ? '%' : undefined}
      inputAriaLabel="Limite em porcentagem"
      thumbAriaLabel="Limite"
      hasTooltipOverThumb={values.hasTooltipOverThumb as boolean}
      isDisabled={values.isDisabled as boolean}
      onChange={(_, v, input, setInput) => {
        const next = input === undefined ? v : Math.min(100, Math.max(0, input))
        setInput?.(next)
        setValue(next)
      }}
    />
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('discrete', 'Passos com nome', false, { prop: 'customSteps' }),
    range('step', 'Passo', 1, [1, 25, 1]),
    bool('showTicks', 'Marcas', false),
    bool('showBoundaries', 'Extremos', true),
    bool('isInputVisible', 'Campo numérico', false),
    bool('hasTooltipOverThumb', 'Dica sobre o marcador', false),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div className="ptf-wide" style={{ padding: '24px 8px 8px' }}>
      <Demo key={`${values.discrete}`} values={values} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Slider escolhe um valor <b>numa faixa</b> quando a posição relativa importa mais que o número exato.
        </>
      }
      sections={[
        {
          title: 'Precisão',
          good: { caption: 'Com campo numérico, dá para digitar o valor exato.', node: <Demo values={{ step: 1, isInputVisible: true }} /> },
          bad: { caption: 'Faixa enorme sem número: difícil acertar.', node: <Slider value={4000} min={0} max={100000} thumbAriaLabel="Valor" /> },
        },
      ]}
      tips={['Poucos valores possíveis: customSteps com rótulos.', 'Dê um nome ao marcador com thumbAriaLabel.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Slider'],
      extraImports: [useStateImport],
      setup: [line('const [value, setValue] = useState(40)'), line('')],
      body: jsx('Slider', [
        { text: 'value={value}' },
        { text: 'thumbAriaLabel="Limite"' },
        raw('discrete', v.discrete, "customSteps={[{ value: 0, label: 'P' }, { value: 100, label: 'G' }]}"),
        !v.discrete && Number(v.step) !== 1 && { key: 'step', text: `step={${v.step}}` },
        flag('showTicks', v.showTicks),
        flag('showBoundaries', v.showBoundaries),
        raw('isInputVisible', v.isInputVisible, 'isInputVisible inputValue={value} inputLabel="%" inputAriaLabel="Limite em porcentagem"'),
        flag('hasTooltipOverThumb', v.hasTooltipOverThumb),
        flag('isDisabled', v.isDisabled),
        { text: 'onChange={(_, v) => setValue(v)}' },
      ]),
    }),
  props: propTable<SliderProps>()([
    { name: 'value', type: 'number', default: '0', description: 'Valor atual.' },
    { name: 'onChange', type: '(event, value, inputValue, setInputValue) => void', default: '—', description: 'Ao arrastar, teclar ou digitar.' },
    { name: 'min', type: 'number', default: '0', description: 'Início da faixa.' },
    { name: 'max', type: 'number', default: '100', description: 'Fim da faixa.' },
    { name: 'step', type: 'number', default: '1', description: 'Intervalo entre valores.' },
    { name: 'customSteps', type: '{ value, label }[]', default: '—', description: 'Passos próprios.' },
    { name: 'showTicks', type: 'boolean', default: 'false', description: 'Marcas nos passos.' },
    { name: 'showBoundaries', type: 'boolean', default: 'true', description: 'Rótulos dos extremos.' },
    { name: 'isInputVisible', type: 'boolean', default: 'false', description: 'Campo numérico ao lado.' },
    { name: 'hasTooltipOverThumb', type: 'boolean', default: 'false', description: 'Dica com o valor.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa.' },
    { name: 'thumbAriaLabel', type: 'string', default: "'Value'", description: 'Nome do marcador.' },
  ]),
}

export default doc
