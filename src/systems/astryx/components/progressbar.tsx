import { ProgressBar, type ProgressBarProps } from '@astryxdesign/core/ProgressBar'
import { flag, jsx, line, num, propTable, str } from '../../code'
import { bool, choice, range, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Rótulo', 'Enviando fotos'),
    range('value', 'Valor', 40, [0, 100, 5]),
    choice('variant', 'Cor', 'accent', [['accent', 'Destaque'], ['success', 'Sucesso'], ['warning', 'Alerta'], ['error', 'Erro'], ['neutral', 'Neutra']]),
    bool('hasValueLabel', 'Mostrar o valor', true),
    bool('isLabelHidden', 'Rótulo oculto'),
    bool('isIndeterminate', 'Sem previsão'),
    bool('marks', 'Meta em 80', false, { prop: 'marks' }),
    bool('isDisabled', 'Desativada'),
  ],
  Preview: ({ values }) => (
    <div className="ax-narrow">
      <ProgressBar
        label={String(values.label)}
        value={Number(values.value)}
        variant={values.variant as ProgressBarProps['variant']}
        hasValueLabel={values.hasValueLabel as boolean}
        isLabelHidden={values.isLabelHidden as boolean}
        isIndeterminate={values.isIndeterminate as boolean}
        marks={values.marks ? [{ value: 80, label: 'Meta' }] : undefined}
        isDisabled={values.isDisabled as boolean}
      />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={<>ProgressBar mostra <b>quanto de uma tarefa já foi</b>, ou que ela está em andamento quando não dá para medir.</>}
      sections={[
        {
          title: 'Medida ou não',
          good: { caption: 'Sabendo o total, mostre o avanço.', node: <ProgressBar label="3 de 10 arquivos" value={3} max={10} /> },
          bad: { caption: 'Várias barras para a mesma operação confundem.', node: <div style={{ display: 'grid', gap: 6 }}><ProgressBar label="Parte 1" value={70} /><ProgressBar label="Parte 2" value={20} /><ProgressBar label="Parte 3" value={50} /></div> },
        },
      ]}
      tips={['O label é obrigatório, mesmo oculto.', 'Ações instantâneas não precisam de barra.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['ProgressBar'],
      body: jsx('ProgressBar', [
        str('label', v.label),
        !v.isIndeterminate && num('value', v.value),
        str('variant', v.variant, 'accent'),
        flag('hasValueLabel', v.hasValueLabel),
        flag('isLabelHidden', v.isLabelHidden),
        flag('isIndeterminate', v.isIndeterminate),
        !!v.marks && line("marks={[{ value: 80, label: 'Meta' }]}", 'marks'),
        flag('isDisabled', v.isDisabled),
      ]),
    }),
  props: propTable<ProgressBarProps>()([
    { name: 'label', type: 'string', default: '—', description: 'Nome da barra.' },
    { name: 'value', type: 'number', default: '0', description: 'Valor atual.' },
    { name: 'max', type: 'number', default: '100', description: 'Total.' },
    { name: 'variant', type: "'accent' | 'success' | 'warning' | 'error' | 'neutral'", default: "'accent'", description: 'Cor.' },
    { name: 'hasValueLabel', type: 'boolean', default: 'false', description: 'Escreve o valor.' },
    { name: 'formatValueLabel', type: '(value, max) => string', default: 'porcentagem', description: 'Formato do valor.' },
    { name: 'isLabelHidden', type: 'boolean', default: 'false', description: 'Só para leitores de tela.' },
    { name: 'isIndeterminate', type: 'boolean', default: 'false', description: 'Animação sem valor.' },
    { name: 'marks', type: '{ value, label }[]', default: '—', description: 'Marcas na trilha.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Cinza.' },
  ]),
}

export default doc
