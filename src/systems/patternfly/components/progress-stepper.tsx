import { ProgressStep, ProgressStepper, type ProgressStepperProps } from '@patternfly/react-core'
import { propTable } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lines } from '../kit'

const steps = ['Construir', 'Testar', 'Publicar', 'Verificar']

const variantOf = (i: number, current: number, failed: boolean) => (i < current ? 'success' : i === current ? (failed ? 'danger' : 'info') : 'pending')

function Demo({ values, id }: { values: Values; id: string }) {
  const current = Number(values.current ?? 2) - 1
  return (
    <div className="ptf-full">
      <ProgressStepper isVertical={values.isVertical as boolean} isCenterAligned={values.isCenterAligned as boolean} isCompact={values.isCompact as boolean} aria-label="Etapas da entrega">
        {steps.map((s, i) => (
          <ProgressStep
            key={s}
            id={`${id}-${i}`}
            titleId={`${id}-${i}-titulo`}
            variant={variantOf(i, current, !!values.failed)}
            isCurrent={i === current}
            description={values.description ? (i < current ? 'Concluído' : i === current ? (values.failed ? 'Falhou' : 'Em andamento') : 'Aguardando') : undefined}
          >
            {s}
          </ProgressStep>
        ))}
      </ProgressStepper>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    range('current', 'Etapa atual', 2, [1, 4, 1], { prop: 'isCurrent' }),
    bool('failed', 'A etapa atual falhou', false, { prop: 'variant' }),
    bool('description', 'Descrições', true, { prop: 'description' }),
    bool('isVertical', 'Na vertical', false, { prop: 'isVertical' }),
    bool('isCenterAligned', 'Centralizado', false, { prop: 'isCenterAligned' }),
    bool('isCompact', 'Compacto', false, { prop: 'isCompact' }),
  ],
  Preview: ({ values }) => <Demo values={values} id="pf-ps-preview" />,
  Usage: () => (
    <Usage
      intro={
        <>
          Mostra <b>em que passo está um processo</b>, feito pela pessoa ou rodando sozinho.
        </>
      }
      sections={[
        {
          title: 'Estado de cada passo',
          good: { caption: 'O que passou, o atual e o que falta são diferentes, com texto.', node: <Demo values={{ current: 3, isVertical: true, description: true }} id="pf-ps-good" /> },
          bad: { caption: 'Sem descrição, resta adivinhar pelo ícone o que houve.', node: <Demo values={{ current: 3, isVertical: true, failed: true }} id="pf-ps-bad" /> },
        },
      ]}
      tips={['Passos com várias telas e campos pedem o Wizard.', 'Uma única quantidade contínua pede a barra de progresso.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['ProgressStepper', 'ProgressStep'],
      body: lines(
        ['<ProgressStepper', 'current'],
        '  aria-label="Etapas da entrega"',
        !!v.isVertical && ['  isVertical', 'isVertical'],
        !!v.isCenterAligned && ['  isCenterAligned', 'isCenterAligned'],
        !!v.isCompact && ['  isCompact', 'isCompact'],
        '>',
        ...steps.map((s, i): [string, string] => {
          const current = Number(v.current) - 1
          const desc = v.description ? ` description="${i < current ? 'Concluído' : i === current ? (v.failed ? 'Falhou' : 'Em andamento') : 'Aguardando'}"` : ''
          return [`  <ProgressStep id="passo-${i + 1}" titleId="passo-${i + 1}-titulo" variant="${variantOf(i, current, !!v.failed)}"${i === current ? ' isCurrent' : ''}${desc}>${s}</ProgressStep>`, i === current ? 'failed' : 'current']
        }),
        '</ProgressStepper>',
      ),
    }),
  props: propTable<ProgressStepperProps>()([
    { name: 'isVertical', type: 'boolean', default: 'false', description: 'Passos em coluna.' },
    { name: 'isCenterAligned', type: 'boolean', default: 'false', description: 'Texto centralizado sob o ícone.' },
    { name: 'isCompact', type: 'boolean', default: 'false', description: 'Menor, sem descrições visíveis em destaque.' },
    { name: 'aria-label', type: 'string', default: '—', description: 'Nome da sequência.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'ProgressStep com variant, isCurrent e description.' },
  ]),
}

export default doc
