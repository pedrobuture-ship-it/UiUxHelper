import { ProgressBar, type ProgressBarProps } from '@react-spectrum/s2'
import { flag, jsx, line, num, propTable, str } from '../../code'
import { bool, choice, range, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, sizes, type Size } from '../kit'

const toProps = (v: Values): ProgressBarProps => ({
  label: String(v.label) || undefined,
  'aria-label': String(v.label) ? undefined : 'Progresso',
  value: Number(v.value),
  isIndeterminate: v.isIndeterminate as boolean,
  size: v.size as Size,
  labelPosition: v.labelPosition as 'top' | 'side',
  staticColor: (v.staticColor || undefined) as ProgressBarProps['staticColor'],
})

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Rótulo', 'Enviando fotos…'),
    range('value', 'Valor', 40, [0, 100, 5]),
    bool('isIndeterminate', 'Sem previsão', false, { hint: 'Quando não dá para saber quanto falta.' }),
    choice('labelPosition', 'Posição do rótulo', 'top', [['top', 'Acima'], ['side', 'Ao lado']]),
    sizes(),
    choice('staticColor', 'Cor fixa', '', [['', 'Do tema'], ['white', 'Branca'], ['black', 'Preta']]),
  ],
  Preview: ({ values }) => {
    const background = values.staticColor === 'white' ? '#1d3a6e' : values.staticColor === 'black' ? '#f2d9a0' : undefined
    return (
      <div className="sp-narrow" style={background ? { background, borderRadius: 12, padding: 24, width: 320 } : undefined}>
        <ProgressBar key={values.label ? 'r' : 's'} {...toProps(values)} UNSAFE_style={{ width: '100%' }} />
      </div>
    )
  },
  Usage: () => (
    <Usage
      intro={
        <>
          ProgressBar mostra o <b>andamento de uma espera</b>. A barra anda sozinha; para uma medida que não é de carregamento, use <b>Meter</b>.
        </>
      }
      sections={[
        {
          title: 'Rótulo',
          good: { caption: 'Diz o que está acontecendo, com reticências.', node: <ProgressBar label="Salvando alterações…" value={60} /> },
          bad: { caption: '"Aguarde" não informa nada.', node: <ProgressBar label="Aguarde" value={60} /> },
        },
      ]}
      tips={['Em espaços baixos, como tabelas e cartões, prefira a barra; em áreas pequenas, o círculo.', 'Se der para calcular, mostre quanto falta.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['ProgressBar'],
      body: jsx('ProgressBar', [
        v.label ? str('label', v.label) : { key: 'label', text: 'aria-label="Progresso"' },
        v.isIndeterminate ? flag('isIndeterminate', true) : num('value', v.value, -1),
        str('labelPosition', v.labelPosition, 'top'),
        str('size', v.size, 'M'),
        str('staticColor', v.staticColor, ''),
        line('styles={style({ width: 320 })}'),
      ]),
    }),
  props: propTable<ProgressBarProps>()([
    { name: 'label', type: 'ReactNode', default: '—', description: 'Rótulo. Sem ele, dê aria-label.' },
    { name: 'value', type: 'number', default: '0', description: 'Andamento.' },
    { name: 'minValue', type: 'number', default: '0', description: 'Início.' },
    { name: 'maxValue', type: 'number', default: '100', description: 'Fim.' },
    { name: 'isIndeterminate', type: 'boolean', default: 'false', description: 'Sem previsão de término.' },
    { name: 'labelPosition', type: "'top' | 'side'", default: "'top'", description: 'Onde fica o rótulo.' },
    { name: 'size', type: "'S' | 'M' | 'L' | 'XL'", default: "'M'", description: 'Tamanho.' },
    { name: 'valueLabel', type: 'ReactNode', default: 'porcentagem', description: 'Texto do valor.' },
    { name: 'staticColor', type: "'white' | 'black' | 'auto'", default: '—', description: 'Cor fixa para fundos coloridos.' },
  ]),
}

export default doc
