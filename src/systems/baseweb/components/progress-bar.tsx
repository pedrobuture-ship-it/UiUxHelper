import { ProgressBar, ProgressBarRounded, type ProgressBarProps } from 'baseui/progress-bar'
import { flag, jsx, num, propTable, str } from '../../code'
import { bool, choice, range, select } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    choice('shape', 'Formato', 'bar', [['bar', 'Barra'], ['round', 'Círculo']], { prop: false }),
    range('value', 'Valor', 40, [0, 100, 5]),
    choice('size', 'Tamanho', 'medium', [['small', 'P'], ['medium', 'M'], ['large', 'G']]),
    select('intent', 'Significado', 'default', ['default', 'positive', 'warning', 'negative', 'brand'], { hint: 'Só na barra.' }),
    range('steps', 'Partes', 1, [1, 5, 1], { hint: 'Só na barra.' }),
    bool('showLabel', 'Mostrar texto', false, { hint: 'Só na barra.' }),
    bool('infinite', 'Sem previsão', false, { hint: 'Só na barra.' }),
  ],
  Preview: ({ values }) => {
    const value = Number(values.value)
    if (values.shape === 'round') return <ProgressBarRounded aria-label="Envio" progress={value / 100} size={values.size as ProgressBarProps['size']} />
    return (
      <div style={{ width: 320, maxWidth: '100%' }}>
        <ProgressBar
          value={value}
          size={values.size as ProgressBarProps['size']}
          intent={values.intent as ProgressBarProps['intent']}
          steps={Number(values.steps)}
          showLabel={values.showLabel as boolean}
          infinite={values.infinite as boolean}
          getProgressLabel={(v) => `${v}% enviado`}
        />
      </div>
    )
  },
  Usage: () => <Usage intro="Mostra quanto falta de uma tarefa que dá para medir." tips={['Nunca volte a barra para trás.', 'Diga o que está sendo feito, e não só o número.', 'Para etapas com nome, use Progress steps.', 'getProgressLabel também é o que os leitores de tela anunciam. Se passar aria-label, ele vale no lugar.']} />,
  code: (v) =>
    v.shape === 'round'
      ? example({ from: 'progress-bar', imports: ['ProgressBarRounded'], body: jsx('ProgressBarRounded', [{ text: 'aria-label="Envio"' }, { key: 'value', text: `progress={${Number(v.value) / 100}}` }, str('size', v.size, 'medium')]) })
      : example({
          from: 'progress-bar',
          imports: ['ProgressBar'],
          body: jsx('ProgressBar', [
            num('value', v.value),
            str('size', v.size, 'medium'),
            str('intent', v.intent, 'default'),
            num('steps', v.steps, 1),
            flag('showLabel', v.showLabel),
            { text: 'getProgressLabel={(value) => `${value}% enviado`}' },
            flag('infinite', v.infinite),
          ]),
        }),
  props: propTable<ProgressBarProps>()([
    { name: 'value', type: 'number', default: '0', description: 'Quanto já foi.' },
    { name: 'minValue', type: 'number', default: '0', description: 'Mínimo.' },
    { name: 'maxValue', type: 'number', default: '100', description: 'Máximo.' },
    { name: 'size', type: 'SIZE', default: "'medium'", description: 'Espessura.' },
    { name: 'intent', type: 'INTENT', default: "'default'", description: 'Cor com significado.' },
    { name: 'steps', type: 'number', default: '1', description: 'Divide a barra.' },
    { name: 'showLabel', type: 'boolean', default: 'false', description: 'Texto embaixo.' },
    { name: 'getProgressLabel', type: '(valor) => nó', default: 'em inglês', description: 'Monta o texto.' },
    { name: 'infinite', type: 'boolean', default: 'false', description: 'Anima sem mostrar valor.' },
    { name: 'errorMessage', type: 'string', default: '—', description: 'Texto de falha.' },
  ]),
}
export default doc
