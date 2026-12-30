import type { ComponentProps } from 'react'
import { BrInput, BrWizard, BrWizardPanel } from '@govbr-ds/react-components'
import { flag, jsx, line, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type WizardProps = ComponentProps<typeof BrWizard>

const doc: ComponentDoc = {
  controls: [bool('vertical', 'Vertical'), bool('showCancelButton', 'Botão cancelar', true)],
  // A biblioteca monta o passo a passo uma vez; a chave remonta quando o painel muda.
  Preview: ({ values }) => (
    <div style={{ width: '100%', textAlign: 'left' }}>
      <BrWizard key={`${values.vertical}-${values.showCancelButton}`} height="300px" vertical={values.vertical as boolean} showCancelButton={values.showCancelButton as boolean}>
        <BrWizardPanel title="Identificação">
          <BrInput label="Nome completo" />
        </BrWizardPanel>
        <BrWizardPanel title="Endereço">
          <BrInput label="CEP" mask="99999-999" />
        </BrWizardPanel>
        <BrWizardPanel title="Revisão">
          <p>Confira os dados antes de concluir. Nesta vitrine nada é enviado.</p>
        </BrWizardPanel>
      </BrWizard>
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          O wizard conduz uma <b>tarefa longa em etapas</b>, uma tela por vez, com avançar e voltar.
        </>
      }
      sections={[
        {
          title: 'Etapas',
          good: { caption: 'Poucas etapas, cada uma com um assunto.', node: <p>Identificação → Endereço → Revisão</p> },
          bad: { caption: 'Uma etapa por campo cansa e esconde o tamanho real.', node: <p>Nome → Sobrenome → Rua → Número → Bairro → CEP → …</p> },
        },
      ]}
      tips={['Deixe voltar sem perder o que foi preenchido.', 'Termine com uma revisão.', 'Para formulários curtos, uma página só é melhor.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['BrWizard', 'BrWizardPanel'],
      body: jsx(
        'BrWizard',
        [flag('vertical', v.vertical), flag('showCancelButton', v.showCancelButton)],
        ['Identificação', 'Endereço', 'Revisão'].map((t) => line(`<BrWizardPanel title="${t}">…</BrWizardPanel>`)),
      ),
    }),
  props: propTable<WizardProps>()([
    { name: 'vertical', type: 'boolean', default: 'false', description: 'Etapas na lateral.' },
    { name: 'height', type: 'string', default: '—', description: 'Altura do componente.' },
    { name: 'initialStep', type: 'number', default: '1', description: 'Etapa inicial.' },
    { name: 'showCancelButton', type: 'boolean', default: 'false', description: 'Mostra "Cancelar".' },
    { name: 'onConclude', type: '(event) => void', default: '—', description: 'Chamado em "Concluir".' },
    { name: 'onChange', type: '(etapa: number) => void', default: '—', description: 'Chamado ao mudar de etapa.' },
  ]),
}

export default doc
