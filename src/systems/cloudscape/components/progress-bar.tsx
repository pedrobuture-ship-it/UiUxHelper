import ProgressBar, { type ProgressBarProps } from '@cloudscape-design/components/progress-bar'
import { propTable } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on } from '../kit'

function Demo({ values }: { values: Values }) {
  const status = values.status as ProgressBarProps['status']
  return (
    <div className="cs-field">
      <ProgressBar
        value={Number(values.value)}
        variant={values.variant as ProgressBarProps['variant']}
        status={status}
        label={values.label ? 'Movendo mensagens' : undefined}
        description={values.description ? 'Da fila de falhas para a fila de pedidos' : undefined}
        additionalInfo={values.info ? 'Cerca de 2 minutos restantes' : undefined}
        resultText={status === 'success' ? 'Mensagens movidas' : status === 'error' ? 'A cópia falhou' : undefined}
        resultButtonText={status === 'error' ? 'Tentar de novo' : undefined}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    range('value', 'Valor', 60, [0, 100, 5]),
    choice('status', 'Situação', 'in-progress', [
      ['in-progress', 'Andando', 'Com percentual.'],
      ['success', 'Concluído', 'Mostra o resultado.'],
      ['error', 'Falhou', 'Com botão de repetir.'],
    ]),
    choice('variant', 'Variante', 'standalone', [
      ['standalone', 'Solta', 'O padrão.'],
      ['flash', 'Em Flashbar', 'Dentro de um aviso colorido.'],
      ['key-value', 'Chave e valor', 'Entre pares.'],
    ]),
    bool('label', 'Rótulo', true, { prop: 'label' }),
    bool('description', 'Descrição', false, { prop: 'description' }),
    bool('info', 'Informação extra', false, { prop: 'additionalInfo' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Andamento de uma operação <b>demorada com fim previsível</b>, em geral de mais de 10 segundos.
        </>
      }
      sections={[
        {
          title: 'Contexto',
          good: { caption: 'Diz o que está em andamento.', node: <Demo values={{ value: 45, status: 'in-progress', label: true, info: true }} /> },
          bad: { caption: 'Uma barra sem rótulo não diz nada.', node: <Demo values={{ value: 45, status: 'in-progress' }} /> },
        },
      ]}
      tips={['Sem duração conhecida, use Spinner.', 'Ponha a barra junto do elemento a que se refere.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['ProgressBar'],
      body: [
        '<ProgressBar',
        `  value={${v.value}}`,
        on('status', v.status !== 'in-progress', `  status="${v.status}"`),
        on('status', v.status === 'success', '  resultText="Mensagens movidas"'),
        on('status', v.status === 'error', '  resultText="A cópia falhou"'),
        on('status', v.status === 'error', '  resultButtonText="Tentar de novo"'),
        on('variant', v.variant !== 'standalone', `  variant="${v.variant}"`),
        on('label', v.label, '  label="Movendo mensagens"'),
        on('description', v.description, '  description="Da fila de falhas para a de pedidos"'),
        on('info', v.info, '  additionalInfo="Cerca de 2 minutos restantes"'),
        '/>',
      ],
    }),
  props: propTable<ProgressBarProps>()([
    { name: 'value', type: 'number', default: '0', description: 'De 0 a 100.' },
    { name: 'status', type: "'in-progress' | 'success' | 'error'", default: "'in-progress'", description: 'Situação.' },
    { name: 'variant', type: "'standalone' | 'flash' | 'key-value'", default: "'standalone'", description: 'Aparência.' },
    { name: 'label', type: 'ReactNode', default: '—', description: 'Nome da operação.' },
    { name: 'description', type: 'ReactNode', default: '—', description: 'Detalhe.' },
    { name: 'additionalInfo', type: 'ReactNode', default: '—', description: 'Texto sob a barra.' },
    { name: 'resultText', type: 'ReactNode', default: '—', description: 'Resultado ao terminar.' },
    { name: 'resultButtonText', type: 'string', default: '—', description: 'Botão no resultado.' },
    { name: 'onResultButtonClick', type: '() => void', default: '—', description: 'Ação do botão.' },
    { name: 'ariaLabel', type: 'string', default: '—', description: 'Nome, quando não há rótulo.' },
  ]),
}

export default doc
