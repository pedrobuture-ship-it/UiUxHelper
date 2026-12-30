import { useState } from 'react'
import { Button, Form, FormGroup, Modal, ModalVariant, ProgressStep, ProgressStepper, TextInput, Wizard, WizardHeader, WizardStep, type WizardProps } from '@patternfly/react-core'
import { propTable } from '../../code'
import { bool, range, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { useAppendTo } from '../context'
import { attr, example, lines, useStateImport } from '../kit'

const steps = ['Informações', 'Origem', 'Rede', 'Acesso', 'Revisão']

function Demo({ values, height = 380, onClose }: { values: Values; height?: number; onClose?: () => void }) {
  const [name, setName] = useState('')
  const [run, setRun] = useState(0)
  const count = Number(values.count ?? 3)
  const restart = () => setRun(run + 1)
  return (
    <div className="ptf-full">
      <Wizard
        key={run}
        height={height}
        navAriaLabel={`Etapas de ${values.title}`}
        isVisitRequired={values.isVisitRequired as boolean}
        onClose={onClose ?? restart}
        onSave={onClose ?? restart}
        header={
          values.header ? (
            <WizardHeader title={String(values.title)} titleId="pf-wiz-titulo" descriptionId="pf-wiz-desc" description="Três ou quatro perguntas e pronto." onClose={onClose ?? restart} closeButtonAriaLabel="Fechar o assistente" />
          ) : undefined
        }
      >
        {steps.slice(0, count).map((s, i) => (
          <WizardStep key={s} id={`passo-${i}`} name={s} footer={{ nextButtonText: i === count - 1 ? 'Criar' : 'Avançar', backButtonText: 'Voltar', cancelButtonText: 'Cancelar' }}>
            {i === 0 ? (
              <Form onSubmit={(e) => e.preventDefault()}>
                <FormGroup label="Nome do projeto" fieldId="pf-wiz-nome">
                  <TextInput id="pf-wiz-nome" value={name} onChange={(_, v) => setName(v)} />
                </FormGroup>
              </Form>
            ) : (
              <p>Conteúdo da etapa “{s}”.</p>
            )}
          </WizardStep>
        ))}
      </Wizard>
    </div>
  )
}

const Outline = ({ names }: { names: string[] }) => (
  <ProgressStepper isVertical aria-label="Etapas do exemplo">
    {names.map((n, i) => (
      <ProgressStep key={n} id={`pf-wiz-${n}`} titleId={`pf-wiz-${n}-titulo`} variant={i === 0 ? 'info' : 'pending'} isCurrent={i === 0}>
        {n}
      </ProgressStep>
    ))}
  </ProgressStepper>
)

function InModal({ values }: { values: Values }) {
  const [open, setOpen] = useState(false)
  const appendTo = useAppendTo()
  return (
    <>
      <Button onClick={() => setOpen(true)}>Abrir o assistente</Button>
      <Modal variant={ModalVariant.large} isOpen={open} onClose={() => setOpen(false)} appendTo={appendTo} aria-label={String(values.title)}>
        <Demo values={{ ...values, header: true }} height={360} onClose={() => setOpen(false)} />
      </Modal>
    </>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Título', 'Criar projeto'),
    range('count', 'Etapas', 3, [2, 5, 1]),
    bool('header', 'Cabeçalho', true, { prop: 'header' }),
    bool('isVisitRequired', 'Só avançar em ordem', true, { prop: 'isVisitRequired' }),
    bool('modal', 'Dentro de um diálogo', false),
  ],
  Preview: ({ values }) => (values.modal ? <InModal values={values} /> : <Demo key={String(values.count)} values={values} />),
  Usage: () => (
    <Usage
      intro={
        <>
          Divide uma tarefa longa, feita de vez em quando, em <b>etapas em ordem</b>, com a lista das etapas ao lado.
        </>
      }
      sections={[
        {
          title: 'Quando dividir',
          good: { caption: 'Várias decisões que dependem umas das outras, com revisão no fim.', node: <Outline names={['Informações', 'Origem', 'Rede', 'Revisão']} /> },
          bad: { caption: 'Dois campos não precisam de assistente: um formulário resolve.', node: <Outline names={['Novo nome', 'Confirmar']} /> },
        },
      ]}
      tips={['O botão da última etapa diz o que acontece (“Criar”), não “Avançar”.', 'Mostre uma revisão antes de concluir quando houver muitas escolhas.', 'Para abas que se visitam em qualquer ordem, use Tabs.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Wizard', 'WizardStep', ...(v.header ? ['WizardHeader'] : []), ...(v.modal ? ['Button', 'Modal', 'ModalVariant'] : [])],
      extraImports: [!!v.modal && useStateImport],
      setup: v.modal ? lines('const [open, setOpen] = useState(false)', 'const close = () => setOpen(false)') : lines('const close = () => {', '  // saia da tela ou feche o fluxo', '}'),
      body: lines(
        !!v.modal && ['<>', 'modal'],
        !!v.modal && '  <Button onClick={() => setOpen(true)}>Abrir o assistente</Button>',
        !!v.modal && `  <Modal variant={ModalVariant.large} isOpen={open} onClose={close} aria-label=${attr(v.title)}>`,
        '<Wizard',
        '  height={400}',
        '  onClose={close}',
        '  onSave={close}',
        !!v.isVisitRequired && ['  isVisitRequired', 'isVisitRequired'],
        !!v.header && [`  header={<WizardHeader title=${attr(v.title)} onClose={close} closeButtonAriaLabel="Fechar o assistente" />}`, 'header'],
        '>',
        ...steps.slice(0, Number(v.count)).flatMap((s, i): [string, string][] => [
          [`  <WizardStep id="passo-${i + 1}" name="${s}" footer={{ nextButtonText: '${i === Number(v.count) - 1 ? 'Criar' : 'Avançar'}', backButtonText: 'Voltar', cancelButtonText: 'Cancelar' }}>`, 'count'],
          [`    Conteúdo da etapa ${s}.`, 'count'],
          ['  </WizardStep>', 'count'],
        ]),
        '</Wizard>',
        !!v.modal && '  </Modal>',
        !!v.modal && '</>',
      ),
    }),
  props: propTable<WizardProps>()([
    { name: 'header', type: 'ReactNode', default: '—', description: 'WizardHeader com título e fechar.' },
    { name: 'height', type: 'number | string', default: '—', description: 'Altura da área do assistente.' },
    { name: 'width', type: 'number | string', default: '—', description: 'Largura da área do assistente.' },
    { name: 'onClose', type: '(event) => void', default: '—', description: 'Cancelar ou fechar.' },
    { name: 'onSave', type: '(event) => void | Promise<void>', default: '—', description: 'Último botão.' },
    { name: 'onStepChange', type: '(event, currentStep, previousStep, scope) => void', default: '—', description: 'Mudança de etapa.' },
    { name: 'isVisitRequired', type: 'boolean', default: 'false', description: 'Só libera a etapa depois de visitada a anterior.' },
    { name: 'isProgressive', type: 'boolean', default: 'false', description: 'Etapas vão aparecendo conforme se avança.' },
    { name: 'startIndex', type: 'number', default: '1', description: 'Etapa inicial.' },
  ]),
}

export default doc
