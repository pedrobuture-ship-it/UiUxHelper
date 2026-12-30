import { ProgressCircle, type ProgressCircleProps } from '@react-spectrum/s2'
import { flag, jsx, line, num, propTable, str } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const toProps = (v: Values): ProgressCircleProps => ({
  'aria-label': 'Carregando',
  value: Number(v.value),
  isIndeterminate: v.isIndeterminate as boolean,
  size: v.size as ProgressCircleProps['size'],
  staticColor: (v.staticColor || undefined) as ProgressCircleProps['staticColor'],
})

const doc: ComponentDoc = {
  controls: [
    range('value', 'Valor', 40, [0, 100, 5]),
    bool('isIndeterminate', 'Sem previsão'),
    choice('size', 'Tamanho', 'M', [['S', 'P'], ['M', 'M'], ['L', 'G']]),
    choice('staticColor', 'Cor fixa', '', [['', 'Do tema'], ['white', 'Branca'], ['black', 'Preta']]),
  ],
  Preview: ({ values }) => {
    const background = values.staticColor === 'white' ? '#1d3a6e' : values.staticColor === 'black' ? '#f2d9a0' : undefined
    const circle = <ProgressCircle {...toProps(values)} />
    return background ? <div style={{ background, borderRadius: 12, padding: 24 }}>{circle}</div> : circle
  },
  Usage: () => (
    <Usage
      intro={
        <>
          ProgressCircle é a espera em <b>pouco espaço</b> ou numa área que está carregando.
        </>
      }
      sections={[
        {
          title: 'Tamanho e lugar',
          good: {
            caption: 'Grande no centro de um painel que carrega.',
            node: <ProgressCircle aria-label="Carregando painel" isIndeterminate size="L" />,
          },
          bad: {
            caption: 'Vários círculos ao mesmo tempo dão a impressão de travamento.',
            node: (
              <div style={{ display: 'flex', gap: 12 }}>
                <ProgressCircle aria-label="1" isIndeterminate />
                <ProgressCircle aria-label="2" isIndeterminate />
                <ProgressCircle aria-label="3" isIndeterminate />
              </div>
            ),
          },
        },
      ]}
      tips={['O pequeno cabe em botões, itens de menu e campos.', 'Sempre dê um aria-label.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['ProgressCircle'],
      body: jsx('ProgressCircle', [
        line('aria-label="Carregando"'),
        v.isIndeterminate ? flag('isIndeterminate', true) : num('value', v.value, -1),
        str('size', v.size, 'M'),
        str('staticColor', v.staticColor, ''),
      ]),
    }),
  props: propTable<ProgressCircleProps>()([
    { name: 'value', type: 'number', default: '0', description: 'Andamento, de 0 a 100.' },
    { name: 'isIndeterminate', type: 'boolean', default: 'false', description: 'Sem previsão.' },
    { name: 'size', type: "'S' | 'M' | 'L'", default: "'M'", description: 'Tamanho.' },
    { name: 'staticColor', type: "'white' | 'black' | 'auto'", default: '—', description: 'Cor fixa.' },
    { name: 'aria-label', type: 'string', default: '—', description: 'Nome para leitores de tela.' },
  ]),
}

export default doc
