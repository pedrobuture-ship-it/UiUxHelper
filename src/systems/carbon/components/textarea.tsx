import { TextArea, type TextAreaProps } from '@carbon/react'
import { flag, jsx, num, propTable, str } from '../../code'
import { bool, range, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    txt('labelText', 'Rótulo', 'Descrição do problema'),
    range('rows', 'Linhas', 4, [2, 10, 1]),
    bool('enableCounter', 'Contador'),
    range('maxCount', 'Limite', 200, [50, 500, 50]),
    bool('invalid', 'Erro'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div style={{ width: 340, maxWidth: '100%' }}>
      <TextArea id="carbon-textarea" labelText={String(values.labelText)} rows={Number(values.rows)} enableCounter={values.enableCounter as boolean} maxCount={Number(values.maxCount)} invalid={values.invalid as boolean} invalidText="Descreva o que aconteceu" disabled={values.disabled as boolean} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro="Texto longo, com várias linhas."
      sections={[
        {
          title: 'Altura',
          good: { caption: 'Do tamanho da resposta esperada.', node: <TextArea id="ta1" labelText="Conte o que houve" rows={4} /> },
          bad: { caption: 'Pequeno demais para um relato.', node: <TextArea id="ta2" labelText="Conte o que houve" rows={1} /> },
        },
      ]}
      tips={['Com limite de caracteres, mostre o contador antes que a pessoa estoure.']}
    />
  ),
  code: (v) => example({ imports: ['TextArea'], body: jsx('TextArea', [{ text: 'id="descricao"' }, str('labelText', v.labelText), num('rows', v.rows, 4), flag('enableCounter', v.enableCounter), v.enableCounter ? num('maxCount', v.maxCount) : false, v.invalid ? { key: 'invalid', text: 'invalid invalidText="Descreva o que aconteceu"' } : false, flag('disabled', v.disabled)]) }),
  props: propTable<TextAreaProps>()([
    { name: 'labelText', type: 'ReactNode', default: 'obrigatório', description: 'Rótulo.' },
    { name: 'rows', type: 'number', default: '4', description: 'Altura em linhas.' },
    { name: 'enableCounter', type: 'boolean', default: 'false', description: 'Mostra quanto falta.' },
    { name: 'maxCount', type: 'number', default: '—', description: 'Máximo de caracteres ou palavras.' },
    { name: 'counterMode', type: "'character' | 'word'", default: "'character'", description: 'O que contar.' },
    { name: 'invalid', type: 'boolean', default: 'false', description: 'Estado de erro.' },
  ]),
}
export default doc
