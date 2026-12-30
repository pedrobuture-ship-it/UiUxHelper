import { Progress, type ProgressProps } from 'antd'
import { jsx, line, num, propTable, str } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    choice('type', 'Forma', 'line', [['line', 'Linha'], ['circle', 'Círculo'], ['dashboard', 'Painel']]),
    range('percent', 'Porcentagem', 60, [0, 100, 1]),
    choice('status', 'Situação', 'auto', [['auto', 'Automática', 'Em 100% vira sucesso.'], ['active', 'Animada', 'Só na linha.'], ['exception', 'Falhou']]),
    choice('size', 'Tamanho', 'medium', [['small', 'P'], ['medium', 'M']]),
    range('steps', 'Passos', 0, [0, 10, 1], { hint: 'Zero é barra contínua.' }),
    choice('strokeLinecap', 'Ponta', 'round', [['round', 'Redonda'], ['butt', 'Reta']]),
    bool('showInfo', 'Mostrar o número', true),
  ],
  Preview: ({ values: v }) => (
    <div className="an-field" style={{ textAlign: v.type === 'line' ? undefined : 'center' }}>
      <Progress
        key={`${v.type}-${v.steps}`}
        type={v.type as ProgressProps['type']}
        percent={Number(v.percent)}
        status={v.status === 'auto' ? undefined : (v.status as ProgressProps['status'])}
        size={v.size as ProgressProps['size']}
        steps={Number(v.steps) || undefined}
        strokeLinecap={v.strokeLinecap as ProgressProps['strokeLinecap']}
        showInfo={v.showInfo as boolean}
        aria-label="Envio do arquivo"
      />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={<>Quanto de uma operação já foi feito. Vale a pena quando ela passa de uns <b>2 segundos</b>.</>}
      sections={[
        {
          title: 'Progresso de verdade',
          good: { caption: 'A porcentagem reflete o trabalho.', node: <Progress percent={45} /> },
          bad: { caption: 'Sem saber quanto falta, não invente número: use Spin.', node: <p>Barra parada em 99%</p> },
        },
      ]}
      tips={['Diga o que está acontecendo perto da barra.', 'Erro precisa de texto e de um jeito de tentar de novo.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Progress'],
      body: jsx('Progress', [
        str('type', v.type, 'line'),
        line(`percent={${v.percent}}`, 'percent'),
        str('status', v.status, 'auto'),
        str('size', v.size, 'medium'),
        v.steps ? num('steps', v.steps, 0) : false,
        str('strokeLinecap', v.strokeLinecap, 'round'),
        !v.showInfo && { key: 'showInfo', text: 'showInfo={false}' },
        line('aria-label="Envio do arquivo"'),
      ]),
    }),
  props: propTable<ProgressProps>()([
    { name: 'percent', type: 'number', default: '0', description: 'De 0 a 100.' },
    { name: 'type', type: "'line' | 'circle' | 'dashboard'", default: "'line'", description: 'Forma.' },
    { name: 'status', type: "'success' | 'exception' | 'normal' | 'active'", default: '—', description: 'Situação.' },
    { name: 'size', type: "'small' | 'medium' | number | [largura, altura]", default: "'medium'", description: 'Tamanho.' },
    { name: 'steps', type: 'number | { count, gap }', default: '—', description: 'Em passos.' },
    { name: 'strokeColor', type: 'string | gradiente', default: '—', description: 'Cor da barra.' },
    { name: 'strokeLinecap', type: "'round' | 'butt' | 'square'", default: "'round'", description: 'Ponta.' },
    { name: 'showInfo', type: 'boolean', default: 'true', description: 'Texto de porcentagem.' },
    { name: 'format', type: '(percent) => ReactNode', default: "percent + '%'", description: 'Texto próprio.' },
  ]),
}

export default doc
