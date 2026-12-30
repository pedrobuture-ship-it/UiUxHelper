import { useState } from 'react'
import { Button } from '@astryxdesign/core/Button'
import { Step, Stepper, type StepperProps } from '@astryxdesign/core/Stepper'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, useStateImport } from '../kit'

const steps = [
  ['Carrinho', 'Confira os itens'],
  ['Entrega', 'Endereço e prazo'],
  ['Pagamento', 'Forma e parcelas'],
] as const

function Demo({ values }: { values: Values }) {
  const [active, setActive] = useState(1)
  return (
    <div style={{ width: '100%', maxWidth: 520, display: 'grid', gap: 16, justifyItems: 'stretch' }}>
      <Stepper
        activeStep={active}
        orientation={values.orientation as StepperProps['orientation']}
        density={values.density as StepperProps['density']}
        indicatorPosition={values.indicatorPosition as StepperProps['indicatorPosition']}
        onStepClick={values.clickable ? setActive : undefined}
        label="Etapas da compra"
      >
        {steps.map(([label, description], i) => (
          <Step key={label} step={i} label={label} description={values.description ? description : undefined} status={values.error && i === 1 ? 'error' : undefined} />
        ))}
      </Stepper>
      <div style={{ display: 'flex', gap: 8 }}>
        <Button label="Voltar" isDisabled={active === 0} onClick={() => setActive(active - 1)} />
        <Button label="Avançar" variant="primary" isDisabled={active === steps.length} onClick={() => setActive(active + 1)} />
      </div>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('orientation', 'Direção', 'horizontal', [['horizontal', 'Deitado'], ['vertical', 'Em pé']]),
    choice('density', 'Densidade', 'balanced', [['compact', 'Compacta'], ['balanced', 'Média'], ['spacious', 'Folgada']]),
    choice('indicatorPosition', 'Marcador', 'separated', [['separated', 'Separado'], ['on-track', 'Na linha']]),
    bool('description', 'Descrições', true),
    bool('clickable', 'Etapas clicáveis', false, { prop: 'onStepClick' }),
    bool('error', 'Erro na entrega', false, { prop: 'status' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Stepper mostra o <b>andamento de um processo em etapas</b>: onde a pessoa está e o que falta.</>}
      sections={[
        {
          title: 'Quantas etapas',
          good: { caption: 'De três a sete, com nomes curtos.', node: <Stepper activeStep={1} label="Exemplo certo"><Step step={0} label="Dados" /><Step step={1} label="Plano" /><Step step={2} label="Revisão" /></Stepper> },
          bad: { caption: 'Duas etapas não precisam de indicador.', node: <Stepper activeStep={0} label="Exemplo errado"><Step step={0} label="Preencha o seu nome completo aqui" /><Step step={1} label="Fim" /></Stepper> },
        },
      ]}
      tips={['Para vistas sem ordem, use abas.', 'Numa etapa desativada, diga o motivo na descrição.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Step', 'Stepper'],
      extraImports: [useStateImport],
      setup: ['const [active, setActive] = useState(1)', ''],
      body: jsx(
        'Stepper',
        [
          line('activeStep={active}'),
          str('orientation', v.orientation, 'horizontal'),
          str('density', v.density, 'balanced'),
          str('indicatorPosition', v.indicatorPosition, 'separated'),
          flag('clickable', v.clickable, 'onStepClick={setActive}'),
          line('label="Etapas da compra"'),
        ],
        [
          line(v.description ? '<Step step={0} label="Carrinho" description="Confira os itens" />' : '<Step step={0} label="Carrinho" />', 'description'),
          line(v.error ? '<Step step={1} label="Entrega" status="error" />' : '<Step step={1} label="Entrega" />', 'error'),
          line('<Step step={2} label="Pagamento" />'),
        ],
      ),
    }).map((l) => (!v.clickable && l.text.includes('const [active, setActive]') ? { ...l, text: l.text.replace('const [active, setActive]', 'const [active]') } : l)),
  props: propTable<StepperProps>()([
    { name: 'activeStep', type: 'number', default: '—', description: 'Etapa atual, a partir de 0.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Um Step por etapa.' },
    { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Direção.' },
    { name: 'onStepClick', type: '(index) => void', default: '—', description: 'Torna as etapas botões.' },
    { name: 'density', type: "'compact' | 'balanced' | 'spacious'", default: "'balanced'", description: 'Espaçamento.' },
    { name: 'indicatorPosition', type: "'separated' | 'on-track'", default: "'separated'", description: 'Marcador e linha.' },
    { name: 'label', type: 'string', default: "'Progress'", description: 'Nome da lista.' },
  ]),
}

export default doc
