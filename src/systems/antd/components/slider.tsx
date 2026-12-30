import { Slider, type SliderSingleProps } from 'antd'
import { flag, jsx, line, num, propTable } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { disabledDoc, example, lines } from '../kit'

const marks = { 0: '0 °C', 25: '25 °C', 50: '50 °C', 100: '100 °C' }

const doc: ComponentDoc = {
  controls: [
    bool('range', 'Intervalo', false, { hint: 'Duas alças, para mínimo e máximo.' }),
    range('step', 'Passo', 1, [1, 25, 1]),
    bool('marks', 'Marcas'),
    bool('dots', 'Parar só nos pontos', false, { hint: 'Use com marcas ou um passo grande.' }),
    bool('vertical', 'Vertical'),
    bool('reverse', 'Invertido'),
    bool('tooltipOpen', 'Valor sempre visível', false, { prop: 'tooltip' }),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values: v }) => {
    const common = {
      step: Number(v.step),
      marks: v.marks ? marks : undefined,
      dots: v.dots as boolean,
      vertical: v.vertical as boolean,
      reverse: v.reverse as boolean,
      disabled: v.disabled as boolean,
      tooltip: v.tooltipOpen ? { open: true } : undefined,
    }
    return (
      <div className="an-wide" style={{ height: v.vertical ? 200 : undefined, display: 'flex', justifyContent: 'center', padding: '32px 20px 8px' }}>
        <div style={{ width: v.vertical ? undefined : '100%', height: v.vertical ? '100%' : undefined }}>
          {v.range ? (
            <Slider key="range" {...common} range defaultValue={[20, 60]} ariaLabelForHandle={['Mínimo', 'Máximo']} />
          ) : (
            <Slider key="single" {...common} defaultValue={30} ariaLabelForHandle="Temperatura" />
          )}
        </div>
      </div>
    )
  },
  Usage: () => (
    <Usage
      intro={<>Escolhe um valor, ou um intervalo, <b>arrastando</b> numa faixa.</>}
      sections={[
        {
          title: 'Precisão',
          good: { caption: 'Volume, brilho, faixa de preço: o aproximado serve.', node: <Slider defaultValue={40} ariaLabelForHandle="Volume" /> },
          bad: { caption: 'Para um número exato, como um valor em reais, use InputNumber.', node: <Slider max={100000} defaultValue={4327} ariaLabelForHandle="Valor" /> },
        },
      ]}
      tips={['Mostre o valor ao lado quando ele importa.', 'Dê um nome a cada alça com ariaLabelForHandle.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Slider'],
      setup: v.marks ? lines(["const marks = { 0: '0 °C', 25: '25 °C', 50: '50 °C', 100: '100 °C' }", 'marks'], '') : [],
      body: (() => {
        const slider = jsx('Slider', [
          flag('range', v.range),
          line(v.range ? 'defaultValue={[20, 60]}' : 'defaultValue={30}', 'range'),
          num('step', v.step, 1),
          flag('marks', v.marks, 'marks={marks}'),
          flag('dots', v.dots),
          flag('vertical', v.vertical),
          flag('reverse', v.reverse),
          !!v.tooltipOpen && { key: 'tooltipOpen', text: 'tooltip={{ open: true }}' },
          flag('disabled', v.disabled),
        ])
        return v.vertical ? [line('<div style={{ height: 200 }}>', 'vertical'), ...slider.map((l) => ({ ...l, text: `  ${l.text}` })), line('</div>', 'vertical')] : slider
      })(),
    }),
  props: propTable<SliderSingleProps>()([
    { name: 'value', type: 'number | [number, number]', default: '—', description: 'Valor controlado.' },
    { name: 'min', type: 'number', default: '0', description: 'Menor valor.' },
    { name: 'max', type: 'number', default: '100', description: 'Maior valor.' },
    { name: 'step', type: 'number | null', default: '1', description: 'Passo; null aceita só as marcas.' },
    { name: 'marks', type: '{ [número]: ReactNode }', default: '—', description: 'Rótulos na faixa.' },
    { name: 'dots', type: 'boolean', default: 'false', description: 'Só para nos pontos.' },
    { name: 'vertical', type: 'boolean', default: 'false', description: 'Em pé.' },
    { name: 'reverse', type: 'boolean', default: 'false', description: 'Do fim para o começo.' },
    { name: 'tooltip', type: '{ open, formatter, placement }', default: '—', description: 'Dica com o valor.' },
    { name: 'onChangeComplete', type: '(value) => void', default: '—', description: 'Soltou a alça.' },
    disabledDoc,
  ]),
}

export default doc
