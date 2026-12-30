import { BrSelectStandard, type BrSelectStandardProps } from '@govbr-ds/react-components'
import { flag, jsx, propTable, str } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, statusControls, statusDocs, statusProps } from '../kit'

const options = ['Ensino fundamental', 'Ensino médio', 'Ensino superior']

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Rótulo', 'Escolaridade'),
    txt('placeholder', 'Texto inicial', 'Selecione'),
    ...statusControls,
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div style={{ width: '100%', maxWidth: 320, textAlign: 'left' }}>
      <BrSelectStandard
        id="gv-select-standard"
        label={String(values.label)}
        placeholder={String(values.placeholder) || undefined}
        options={options}
        disabled={values.disabled as boolean}
        {...statusProps(values.status, values.feedbackText)}
      />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          A lista <b>nativa do navegador</b> com o visual do GOV.BR: leve, acessível e com o seletor próprio do celular.
        </>
      }
      sections={[
        {
          title: 'Quando usar',
          good: { caption: 'Poucas opções e sem busca.', node: <BrSelectStandard id="gv-ss-a" label="Turno" options={['Manhã', 'Tarde', 'Noite']} /> },
          bad: { caption: 'Centenas de itens sem busca: use Select.', node: <BrSelectStandard id="gv-ss-b" label="Município" options={['Abadia de Goiás', 'Abadiânia', 'Acreúna', 'Adelândia']} /> },
        },
      ]}
      tips={['Sempre com rótulo.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['BrSelectStandard'],
      body: jsx('BrSelectStandard', [
        str('label', v.label),
        !!v.placeholder && str('placeholder', v.placeholder),
        { text: `options={['Ensino fundamental', 'Ensino médio', 'Ensino superior']}` },
        str('status', v.status, ''),
        !!v.feedbackText && str('feedbackText', v.feedbackText),
        flag('disabled', v.disabled),
      ]),
    }),
  props: propTable<BrSelectStandardProps>()([
    { name: 'options', type: 'string[] | { label, value }[]', default: '—', description: 'As opções.' },
    { name: 'label', type: 'string', default: '—', description: 'Rótulo.' },
    { name: 'placeholder', type: 'string', default: '—', description: 'Primeira linha, sem valor.' },
    { name: 'onChange', type: '(event) => void', default: '—', description: 'Evento nativo do select.' },
    ...statusDocs,
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa.' },
  ]),
}

export default doc
