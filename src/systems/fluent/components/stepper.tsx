import { Button } from '@fluentui/react-components'
import { useState } from 'react'
import { bool, choice, range } from '../../controls'
import { example, flag, jsx, line, propTable, raw, str } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { Stepper, type StepperProps } from '../Stepper'
import source from '../Stepper.tsx?raw'

const steps = [
  { label: 'Cliente', description: 'Nome e contato' },
  { label: 'Equipamento', description: 'O que chegou' },
  { label: 'Orçamento', description: 'Peças e mão de obra' },
  { label: 'Entrega', description: 'Data combinada' },
]

const pick = (descriptions: unknown) => steps.map(({ label, description }) => (descriptions ? { label, description } : { label }))

function Demo({ values }: { values: Values }) {
  const [current, setCurrent] = useState(Number(values.current) - 1)
  return (
    <div className="stack" style={{ alignItems: 'center', width: 'min(520px, 100%)' }}>
      <Stepper
        steps={pick(values.descriptions)}
        current={current}
        orientation={values.orientation as StepperProps['orientation']}
        size={values.size as StepperProps['size']}
        error={values.error as boolean}
        onStepSelect={values.clickable ? setCurrent : undefined}
        aria-label="Ordem de serviço"
      />
      <div className="row">
        <Button disabled={current === 0} onClick={() => setCurrent(current - 1)}>
          Voltar
        </Button>
        <Button appearance="primary" disabled={current === steps.length} onClick={() => setCurrent(current + 1)}>
          {current >= steps.length - 1 ? 'Concluir' : 'Avançar'}
        </Button>
      </div>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('orientation', 'Orientação', 'horizontal', [
      ['horizontal', 'Horizontal'],
      ['vertical', 'Vertical', 'Melhor para nomes longos e telas estreitas.'],
    ]),
    range('current', 'Etapa atual', 2, [1, 5, 1], { hint: '5 = tudo concluído. No código, a contagem começa em 0.' }),
    choice('size', 'Tamanho', 'medium', [['small', 'P'], ['medium', 'M']]),
    bool('descriptions', 'Descrições', true, { prop: 'description' }),
    bool('error', 'Erro na etapa atual'),
    bool('clickable', 'Voltar clicando', true, { prop: 'onStepSelect', hint: 'Clique numa etapa concluída.' }),
  ],

  Preview: ({ values }) => <Demo key={String(values.current)} values={values} />,

  Usage: () => (
    <Usage
      intro={
        <>
          <b>Extra da Buture Tech: não faz parte do Fluent 2.</b> Mostra em que <b>etapa de um processo com ordem
          fixa</b> a pessoa está, como um cadastro em partes. Para alternar entre conteúdos sem ordem, use{' '}
          <b>Tablist</b>; para progresso contínuo, <b>Progress bar</b>.
        </>
      }
      sections={[
        {
          title: 'Rótulos',
          good: { caption: 'Nomes curtos, do mesmo tipo.', node: <Stepper size="small" current={1} steps={[{ label: 'Dados' }, { label: 'Pagamento' }, { label: 'Revisão' }]} /> },
          bad: { caption: 'Frases longas competem com o formulário.', node: <Stepper size="small" current={1} steps={[{ label: 'Preencha os seus dados' }, { label: 'Agora escolha como pagar' }, { label: 'Confira tudo antes' }]} /> },
        },
      ]}
      tips={[
        'De três a cinco etapas; com mais que isso, agrupe.',
        'Permita voltar sem perder o que foi preenchido.',
        'No erro, explique o problema junto do campo, não só no indicador.',
      ]}
      source={{ name: 'Stepper.tsx', code: source }}
    />
  ),

  code: (v) =>
    example({
      imports: [],
      extraImports: [line("import { useState } from 'react'"), line("import { Stepper } from './Stepper'")],
      setup: [
        line('const steps = ['),
        ...pick(v.descriptions).map((s) => line(`  { label: '${s.label}'${s.description ? `, description: '${s.description}'` : ''} },`, 'descriptions')),
        line(']'),
        { key: 'current', text: `const [current, setCurrent] = useState(${Number(v.current) - 1})` },
        line(''),
      ],
      body: jsx('Stepper', [
        { text: 'steps={steps}' },
        { text: 'current={current}' },
        str('orientation', v.orientation, 'horizontal'),
        str('size', v.size, 'medium'),
        flag('error', v.error),
        raw('clickable', v.clickable, 'onStepSelect={setCurrent}'),
        { text: 'aria-label="Ordem de serviço"' },
      ]),
    }),

  props: propTable<StepperProps>()([
    { name: 'steps', type: '{ label, description? }[]', default: 'obrigatório', description: 'Etapas, na ordem.' },
    { name: 'current', type: 'number', default: 'obrigatório', description: 'Etapa atual, a partir de 0.' },
    { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Direção.' },
    { name: 'size', type: "'small' | 'medium'", default: "'medium'", description: 'Tamanho.' },
    { name: 'error', type: 'boolean', default: 'false', description: 'Marca a etapa atual com erro.' },
    { name: 'onStepSelect', type: '(index) => void', default: '—', description: 'Torna as etapas concluídas clicáveis.' },
  ]),
}

export default doc
