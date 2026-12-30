import { BrCheckbox, type BrCheckboxProps } from '@govbr-ds/react-components'
import { flag, jsx, propTable, str } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Rótulo', 'Quero receber avisos por e-mail'),
    bool('indeterminate', 'Estado parcial', false, { hint: 'Quando só alguns itens do grupo estão marcados.' }),
    bool('disabled', 'Desativado'),
  ],
  // O DOM guarda o estado; a chave remonta quando o painel muda.
  Preview: ({ values }) => (
    <BrCheckbox
      key={`${values.indeterminate}`}
      id="gv-checkbox"
      label={String(values.label)}
      indeterminate={values.indeterminate as boolean}
      disabled={values.disabled as boolean}
    />
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Caixa de seleção para <b>ligar ou desligar uma opção</b>, ou escolher várias de uma lista.
        </>
      }
      sections={[
        {
          title: 'Texto',
          good: { caption: 'Afirmação: marcar significa "sim".', node: <BrCheckbox id="gv-cb-good" label="Autorizo o envio por e-mail" /> },
          bad: { caption: 'Negação obriga a pensar ao contrário.', node: <BrCheckbox id="gv-cb-bad" label="Não desejo deixar de receber" /> },
        },
      ]}
      tips={['Não venha marcada quando significa consentimento.', 'Para escolher uma só entre várias, use Radio.']}
    />
  ),
  code: (v) => example({ imports: ['BrCheckbox'], body: jsx('BrCheckbox', [str('label', v.label), flag('indeterminate', v.indeterminate), flag('disabled', v.disabled)]) }),
  props: propTable<BrCheckboxProps>()([
    { name: 'label', type: 'string', default: '—', description: 'Texto ao lado da caixa.' },
    { name: 'indeterminate', type: 'boolean', default: 'false', description: 'Mostra o traço de seleção parcial.' },
    { name: 'checked', type: 'boolean', default: '—', description: 'Marcação controlada.' },
    { name: 'onChange', type: '(event) => void', default: '—', description: 'Chamado quando muda.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa.' },
  ]),
}

export default doc
