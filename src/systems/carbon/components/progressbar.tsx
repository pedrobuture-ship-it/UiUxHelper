import { ProgressBar, type ProgressBarProps } from '@carbon/react'
import { jsx, num, propTable, str } from '../../code'
import { bool, choice, range, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Rótulo', 'Enviando fotos'),
    range('value', 'Valor', 40, [0, 100, 5]),
    bool('indeterminate', 'Sem previsão', false, { prop: false, hint: 'Sem a prop value.' }),
    choice('status', 'Estado', 'active', [['active', 'Andando'], ['finished', 'Concluído'], ['error', 'Falhou']]),
    choice('size', 'Espessura', 'big', [['small', '4px'], ['big', '8px']]),
    choice('type', 'Alinhamento', 'default', [['default', 'Padrão'], ['inline', 'Em linha'], ['indented', 'Recuado']]),
  ],
  Preview: ({ values }) => (
    <div style={{ width: 320, textAlign: 'left' }}>
      <ProgressBar label={String(values.label)} value={values.indeterminate ? undefined : Number(values.value)} status={values.status as ProgressBarProps['status']} size={values.size as ProgressBarProps['size']} type={values.type as ProgressBarProps['type']} helperText={values.indeterminate ? 'Preparando tudo…' : `${values.value}% concluído`} />
    </div>
  ),
  Usage: () => <Usage intro="Andamento de um processo demorado, de preferência com quanto falta." tips={['Prefira o progresso real ao indeterminado.', 'Para uma ação curta, InlineLoading.']} />,
  code: (v) => example({ imports: ['ProgressBar'], body: jsx('ProgressBar', [str('label', v.label), v.indeterminate ? false : num('value', v.value), str('status', v.status, 'active'), str('size', v.size, 'big'), str('type', v.type, 'default')]) }),
  props: propTable<ProgressBarProps>()([
    { name: 'label', type: 'string', default: 'obrigatório', description: 'Rótulo.' },
    { name: 'value', type: 'number', default: '—', description: 'Sem valor, fica indeterminado.' },
    { name: 'max', type: 'number', default: '100', description: 'Total.' },
    { name: 'status', type: "'active' | 'finished' | 'error'", default: "'active'", description: 'Estado.' },
    { name: 'size', type: "'small' | 'big'", default: "'big'", description: 'Espessura.' },
    { name: 'helperText', type: 'string', default: '—', description: 'Texto abaixo.' },
  ]),
}
export default doc
