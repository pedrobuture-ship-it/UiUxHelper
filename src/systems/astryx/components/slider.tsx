import { useState } from 'react'
import { Slider, type SliderProps } from '@astryxdesign/core/Slider'
import { flag, jsx, line, num, propTable, str } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, fieldControls, fieldDocs, fieldLines, fieldProps, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [one, setOne] = useState(40)
  const [two, setTwo] = useState<[number, number]>([20, 70])
  const vertical = values.orientation === 'vertical'
  const common = {
    ...fieldProps(values),
    step: Number(values.step),
    orientation: values.orientation as SliderProps['orientation'],
    valueDisplay: values.valueDisplay as SliderProps['valueDisplay'],
    marks: values.marks ? [{ value: 0, label: '0%' }, { value: 50, label: '50%' }, { value: 100, label: '100%' }] : undefined,
    formatValue: (v: number) => `${v}%`,
  }
  return (
    <div className="ax-narrow" style={{ height: vertical ? 220 : undefined }}>
      {values.isRange ? <Slider {...common} value={two} onChange={setTwo} /> : <Slider {...common} value={one} onChange={setOne} />}
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('Volume'),
    bool('isRange', 'Intervalo (duas alças)', false, { prop: 'value' }),
    range('step', 'Passo', 1, [1, 25, 1]),
    choice('valueDisplay', 'Valor', 'tooltip', [['tooltip', 'Na dica'], ['text', 'Em texto'], ['none', 'Oculto']]),
    choice('orientation', 'Direção', 'horizontal', [['horizontal', 'Deitado'], ['vertical', 'Em pé']]),
    bool('marks', 'Marcas'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Slider explora um <b>intervalo contínuo</b>: volume, preço, porcentagem.</>}
      sections={[
        {
          title: 'Precisão',
          good: { caption: 'O valor aproximado basta.', node: <Slider label="Brilho" value={60} onChange={() => {}} valueDisplay="text" formatValue={(v) => `${v}%`} /> },
          bad: { caption: 'Valor exato de um pagamento pede um campo numérico.', node: <Slider label="Valor do boleto (R$)" value={3847} max={10000} onChange={() => {}} valueDisplay="text" /> },
        },
      ]}
      tips={['Formate com unidade: "R$ 50", "75%".']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Slider'],
      extraImports: [useStateImport],
      setup: [line(v.isRange ? 'const [value, setValue] = useState<[number, number]>([20, 70])' : 'const [value, setValue] = useState(40)', 'isRange'), ''],
      body: jsx('Slider', [
        ...fieldLines(v),
        line('value={value}'),
        line('onChange={setValue}'),
        num('step', v.step, 1),
        str('valueDisplay', v.valueDisplay, 'tooltip'),
        str('orientation', v.orientation, 'horizontal'),
        flag('marks', v.marks, "marks={[{ value: 0, label: '0%' }, { value: 100, label: '100%' }]}"),
        line('formatValue={(n) => `${n}%`}'),
      ]),
    }),
  props: propTable<SliderProps>()([
    ...fieldDocs,
    { name: 'value', type: 'number | [number, number]', default: '—', description: 'Um valor ou um intervalo.' },
    { name: 'onChange', type: '(value) => void', default: '—', description: 'Chamado a cada passo.' },
    { name: 'onChangeEnd', type: '(value) => void', default: '—', description: 'Chamado ao soltar.' },
    { name: 'min', type: 'number', default: '0', description: 'Mínimo.' },
    { name: 'max', type: 'number', default: '100', description: 'Máximo.' },
    { name: 'step', type: 'number', default: '1', description: 'Passo.' },
    { name: 'valueDisplay', type: "'tooltip' | 'text' | 'none'", default: "'tooltip'", description: 'Onde mostrar o valor.' },
    { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Direção.' },
    { name: 'marks', type: '{ value, label? }[]', default: '—', description: 'Marcas na trilha.' },
    { name: 'formatValue', type: '(value) => string', default: '—', description: 'Formato do valor, também lido em voz.' },
  ]),
}

export default doc
