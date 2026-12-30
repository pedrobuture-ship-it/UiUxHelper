import { Progress, type ProgressProps } from 'tdesign-react'
import { jsx, line, propTable, raw, str } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const Demo = ({ values: v }: { values: Values }) => (
  <div className="td-field" style={{ display: 'grid', justifyItems: v.theme === 'circle' ? 'center' : undefined }}>
    <Progress
      theme={v.theme as ProgressProps['theme']}
      percentage={Number(v.percentage)}
      status={v.status === 'auto' ? undefined : (v.status as ProgressProps['status'])}
      size={v.size as string}
      label={v.label as boolean}
      color={v.gradient ? { '0%': '#0052d9', '100%': '#2ba471' } : undefined}
      strokeWidth={v.thick ? 12 : undefined}
    />
  </div>
)

const doc: ComponentDoc = {
  controls: [
    choice('theme', 'Formato', 'line', [['line', 'Linha'], ['plump', 'Barra cheia', 'O número vai dentro da barra.'], ['circle', 'Círculo']], { prop: 'theme' }),
    range('percentage', 'Andamento', 60, [0, 100, 5], { prop: 'percentage' }),
    choice('status', 'Estado', 'auto', [['auto', 'Automático'], ['active', 'Em movimento'], ['success', 'Sucesso'], ['warning', 'Alerta'], ['error', 'Erro']], { prop: 'status' }),
    choice('size', 'Tamanho do círculo', 'medium', [['small', 'P'], ['medium', 'M'], ['large', 'G']], { prop: 'size' }),
    bool('label', 'Número', true, { prop: 'label' }),
    bool('gradient', 'Degradê', false, { prop: 'color' }),
    bool('thick', 'Traço grosso', false, { prop: 'strokeWidth' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Progress mostra <b>quanto de uma tarefa já foi feito</b> quando ela demora.</>}
      sections={[
        {
          title: 'Andamento conhecido',
          good: { caption: 'Dá para prever quanto falta.', node: <div className="td-field"><Progress percentage={72} /></div> },
          bad: { caption: 'Barra parada em zero para algo que não se mede: use Loading.', node: <div className="td-field"><Progress percentage={0} /></div> },
        },
      ]}
      tips={['A diretriz indica a barra quando a tarefa pode passar de 4 segundos ou roda em segundo plano.', 'Para a página toda, centralize; para um bloco, ponha dentro dele.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Progress'],
      body: jsx('Progress', [
        str('theme', v.theme, 'line'),
        line(`percentage={${v.percentage}}`, 'percentage'),
        str('status', v.status, 'auto'),
        v.theme === 'circle' && str('size', v.size, 'medium'),
        raw('label', !v.label, 'label={false}'),
        raw('gradient', v.gradient, "color={{ '0%': '#0052d9', '100%': '#2ba471' }}"),
        raw('thick', v.thick, 'strokeWidth={12}'),
      ]),
    }),
  props: propTable<ProgressProps>()([
    { name: 'percentage', type: 'number', default: '0', description: 'Quanto já foi, de 0 a 100.' },
    { name: 'theme', type: "'line' | 'plump' | 'circle'", default: "'line'", description: 'Formato.' },
    { name: 'status', type: "'success' | 'error' | 'warning' | 'active'", default: '—', description: 'Cor e animação.' },
    { name: 'label', type: 'TNode', default: 'true', description: 'Texto do andamento.' },
    { name: 'size', type: 'string | number', default: "'medium'", description: 'Diâmetro do círculo.' },
    { name: 'strokeWidth', type: 'string | number', default: '—', description: 'Espessura.' },
    { name: 'color', type: 'string | string[] | object', default: "''", description: 'Cor ou degradê.' },
    { name: 'trackColor', type: 'string', default: "''", description: 'Cor do trilho.' },
  ]),
}

export default doc
