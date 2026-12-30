import { Meter, type MeterProps } from '@react-spectrum/s2'
import { jsx, line, num, propTable, str } from '../../code'
import { choice, range, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, sizes, type Size } from '../kit'

const toProps = (v: Values): MeterProps => ({
  label: String(v.label) || undefined,
  'aria-label': String(v.label) ? undefined : 'Medida',
  value: Number(v.value),
  variant: v.variant as MeterProps['variant'],
  size: v.size as Size,
  labelPosition: v.labelPosition as 'top' | 'side',
})

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Rótulo', 'Armazenamento usado'),
    range('value', 'Valor', 70, [0, 100, 5]),
    choice('variant', 'Significado', 'informative', [['informative', 'Informação'], ['positive', 'Bom'], ['notice', 'Atenção'], ['negative', 'Crítico']]),
    choice('labelPosition', 'Posição do rótulo', 'top', [['top', 'Acima'], ['side', 'Ao lado']]),
    sizes(),
  ],
  Preview: ({ values }) => (
    <div className="sp-narrow">
      <Meter key={values.label ? 'r' : 's'} {...toProps(values)} UNSAFE_style={{ width: '100%' }} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Meter mostra <b>uma medida numa escala fixa</b>: espaço usado, força da senha, meta cumprida. Não é carregamento.
        </>
      }
      sections={[
        {
          title: 'Cor acompanha o valor',
          good: { caption: 'Quase cheio: cor crítica e rótulo claro.', node: <Meter label="Espaço quase cheio" value={95} variant="negative" /> },
          bad: { caption: 'Verde em 95% de disco sugere que está tudo bem.', node: <Meter label="Espaço usado" value={95} variant="positive" /> },
        },
      ]}
      tips={['Se mudar a cor conforme o valor, combine com o que a pessoa entende por bom e ruim.', 'Em tabelas, o cabeçalho da coluna pode servir de rótulo.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Meter'],
      body: jsx('Meter', [
        v.label ? str('label', v.label) : { key: 'label', text: 'aria-label="Medida"' },
        num('value', v.value, -1),
        str('variant', v.variant, 'informative'),
        str('labelPosition', v.labelPosition, 'top'),
        str('size', v.size, 'M'),
        line('styles={style({ width: 320 })}'),
      ]),
    }),
  props: propTable<MeterProps>()([
    { name: 'label', type: 'ReactNode', default: '—', description: 'Rótulo.' },
    { name: 'value', type: 'number', default: '0', description: 'Medida.' },
    { name: 'variant', type: "'informative' | 'positive' | 'notice' | 'negative'", default: "'informative'", description: 'Significado pela cor.' },
    { name: 'minValue', type: 'number', default: '0', description: 'Início da escala.' },
    { name: 'maxValue', type: 'number', default: '100', description: 'Fim da escala.' },
    { name: 'valueLabel', type: 'ReactNode', default: 'porcentagem', description: 'Texto do valor.' },
    { name: 'labelPosition', type: "'top' | 'side'", default: "'top'", description: 'Onde fica o rótulo.' },
    { name: 'size', type: "'S' | 'M' | 'L' | 'XL'", default: "'M'", description: 'Tamanho.' },
  ]),
}

export default doc
