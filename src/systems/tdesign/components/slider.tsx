import { Slider, type SliderProps } from 'tdesign-react'
import { useState } from 'react'
import { flag, jsx, line, propTable, raw, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { disabledDoc, example, lines } from '../kit'

const MARKS = { 0: '0', 50: '50', 100: '100' }

function Demo({ values: v }: { values: Values }) {
  const isRange = v.range as boolean
  const [one, setOne] = useState(40)
  const [two, setTwo] = useState([20, 70])
  const vertical = v.layout === 'vertical'
  return (
    <div className="td-field" style={{ padding: '8px 8px 24px', height: vertical ? 220 : undefined, display: vertical ? 'flex' : undefined, justifyContent: 'center' }}>
      <Slider
        value={isRange ? two : one}
        onChange={(next) => (Array.isArray(next) ? setTwo(next) : setOne(next))}
        range={isRange}
        layout={v.layout as SliderProps['layout']}
        step={v.step ? 10 : 1}
        showStep={v.step as boolean}
        marks={v.marks ? MARKS : undefined}
        inputNumberProps={v.input ? { theme: 'column' } : false}
        disabled={v.disabled as boolean}
        label
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('range', 'Intervalo', false, { hint: 'Dois cursores.' }),
    choice('layout', 'Direção', 'horizontal', [['horizontal', 'Linha'], ['vertical', 'Coluna']], { prop: 'layout' }),
    bool('step', 'Passos de 10', false, { prop: 'step' }),
    bool('marks', 'Marcas', false, { prop: 'marks' }),
    bool('input', 'Com campo numérico', false, { prop: 'inputNumberProps' }),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Slider escolhe um número <b>mostrando a proporção em tempo real</b>, como volume ou brilho.</>}
      sections={[
        {
          title: 'Passo que dá para acertar',
          good: { caption: 'Passos de 10 numa faixa de 100.', node: <div className="td-field" style={{ padding: '8px 8px 24px' }}><Slider defaultValue={30} step={10} showStep marks={MARKS} /></div> },
          bad: { caption: 'Faixa enorme com passo de 1: acertar 1 234 é sorte.', node: <div className="td-field" style={{ padding: 8 }}><Slider defaultValue={1234} max={100000} /></div> },
        },
      ]}
      tips={['Mostre o valor no balão ou num campo numérico ao lado.', 'Se houver marcas, mantenha o mesmo intervalo entre elas.', 'Para mostrar andamento de uma tarefa, use Progress.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Slider'],
      extraImports: [line("import { useState } from 'react'"), line("import type { SliderProps } from 'tdesign-react'")],
      setup: lines([`const [value, setValue] = useState<NonNullable<SliderProps['value']>>(${v.range ? '[20, 70]' : '40'})`, 'range']),
      body: jsx('Slider', [
        line('value={value}'),
        line('onChange={(next) => setValue(next as typeof value)}'),
        line('label'),
        flag('range', v.range),
        str('layout', v.layout, 'horizontal'),
        raw('step', v.step, 'step={10}'),
        raw('step', v.step, 'showStep'),
        raw('marks', v.marks, "marks={{ 0: '0', 50: '50', 100: '100' }}"),
        raw('input', v.input, "inputNumberProps={{ theme: 'column' }}"),
        flag('disabled', v.disabled),
      ]),
    }),
  props: propTable<SliderProps>()([
    { name: 'value', type: 'number | number[]', default: '0', description: 'Valor (ou defaultValue).' },
    { name: 'range', type: 'boolean', default: 'false', description: 'Intervalo com dois cursores.' },
    { name: 'min', type: 'number', default: '0', description: 'Menor valor.' },
    { name: 'max', type: 'number', default: '100', description: 'Maior valor.' },
    { name: 'step', type: 'number', default: '1', description: 'Passo.' },
    { name: 'showStep', type: 'boolean', default: 'false', description: 'Marca os passos na trilha.' },
    { name: 'marks', type: 'number[] | SliderMarks', default: '—', description: 'Rótulos na trilha.' },
    { name: 'layout', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Direção.' },
    { name: 'label', type: 'string | boolean | TNode', default: '—', description: 'Texto do balão; true mostra o valor.' },
    { name: 'inputNumberProps', type: 'boolean | InputNumberProps', default: 'false', description: 'Acrescenta o campo numérico.' },
    disabledDoc,
    { name: 'onChange', type: '(value) => void', default: '—', description: 'Arrastando.' },
    { name: 'onChangeEnd', type: '(value) => void', default: '—', description: 'Soltou.' },
  ]),
}

export default doc
