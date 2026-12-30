import { useState } from 'react'
import Container from '@cloudscape-design/components/container'
import FormField from '@cloudscape-design/components/form-field'
import Input from '@cloudscape-design/components/input'
import Wizard, { type WizardProps } from '@cloudscape-design/components/wizard'
import { line, propTable } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [step, setStep] = useState(0)
  const [name, setName] = useState('pedidos')
  return (
    <div className="cs-wide">
      <Wizard
        activeStepIndex={step}
        onNavigate={({ detail }) => setStep(detail.requestedStepIndex)}
        onSubmit={() => setStep(0)}
        onCancel={() => setStep(0)}
        allowSkipTo={values.skip as boolean}
        isLoadingNextStep={values.loading as boolean}
        submitButtonText={String(values.submit)}
        steps={[
          { title: 'Dar um nome', content: <Container><FormField label="Nome"><Input value={name} onChange={({ detail }) => setName(detail.value)} /></FormField></Container> },
          { title: 'Configurar alertas', isOptional: values.optional as boolean, content: <Container>Avisos por e-mail.</Container> },
          { title: 'Revisar e criar', content: <Container>Nome: {name}</Container> },
        ]}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('submit', 'Botão final', 'Criar fila', { prop: 'submitButtonText' }),
    bool('optional', 'Segunda etapa opcional', true, { prop: 'steps' }),
    bool('skip', 'Pular etapas opcionais', false, { prop: 'allowSkipTo' }),
    bool('loading', 'Carregando a próxima', false, { prop: 'isLoadingNextStep' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Tarefa longa dividida em <b>páginas em sequência</b>, com a lista de etapas ao lado, o cabeçalho e os botões.
        </>
      }
      sections={[
        {
          title: 'Títulos',
          good: { caption: 'Cada etapa é uma ação curta, igual no menu e no cabeçalho.', node: <ol><li>Dar um nome</li><li>Configurar alertas</li><li>Revisar e criar</li></ol> },
          bad: { caption: 'Títulos genéricos não dizem o que vem.', node: <ol><li>Passo A</li><li>Mais opções</li><li>Fim</li></ol> },
        },
      ]}
      tips={['Se houver alterações não salvas, confirme a saída num modal.', 'No App layout, o Wizard é o primeiro item do conteúdo, com contentType="wizard".']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Wizard'],
      extraImports: [useStateImport],
      setup: ['const [step, setStep] = useState(0)', ''],
      body: [
        '<Wizard',
        '  activeStepIndex={step}',
        '  onNavigate={({ detail }) => setStep(detail.requestedStepIndex)}',
        line(`  submitButtonText={${JSON.stringify(v.submit)}}`, 'submit'),
        on('skip', v.skip, '  allowSkipTo'),
        on('loading', v.loading, '  isLoadingNextStep'),
        '  steps={[',
        "    { title: 'Dar um nome', content: 'Campo do nome.' },",
        line(`    { title: 'Configurar alertas', content: 'Avisos.'${v.optional ? ', isOptional: true' : ''} },`, v.optional ? 'optional' : undefined),
        "    { title: 'Revisar e criar', content: 'Resumo.' },",
        '  ]}',
        '/>',
      ],
    }),
  props: propTable<WizardProps>()([
    { name: 'steps', type: 'ReadonlyArray<{ title; content; description; isOptional; errorText; info }>', default: '—', description: 'As etapas.' },
    { name: 'activeStepIndex', type: 'number', default: '—', description: 'Etapa atual.' },
    { name: 'onNavigate', type: '({ detail: { requestedStepIndex, reason } }) => void', default: '—', description: 'Pedido de mudança.' },
    { name: 'onSubmit', type: '() => void', default: '—', description: 'Botão final.' },
    { name: 'onCancel', type: '() => void', default: '—', description: 'Cancelar.' },
    { name: 'submitButtonText', type: 'string', default: '—', description: 'Texto do botão final.' },
    { name: 'allowSkipTo', type: 'boolean', default: 'false', description: 'Pular direto quando o meio é opcional.' },
    { name: 'isLoadingNextStep', type: 'boolean', default: 'false', description: 'Espera na troca.' },
    { name: 'i18nStrings', type: 'WizardProps.I18nStrings', default: '—', description: 'Textos dos botões e da navegação.' },
  ]),
}

export default doc
