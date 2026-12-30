import { TextArea, type TextAreaProps } from '@patternfly/react-core'
import { flag, jsx, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    choice('resizeOrientation', 'Redimensionar', 'both', [['both', 'Livre'], ['vertical', 'Altura'], ['horizontal', 'Largura'], ['none', 'Não']]),
    choice('validated', 'Validação', 'default', [['default', 'Normal'], ['success', 'Sucesso'], ['warning', 'Alerta'], ['error', 'Erro']]),
    bool('autoResize', 'Crescer com o texto', false, { hint: 'Digite várias linhas.' }),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div className="ptf-wide">
      <TextArea
        key={`${values.autoResize}`}
        aria-label="Descrição"
        resizeOrientation={values.resizeOrientation as TextAreaProps['resizeOrientation']}
        validated={values.validated as TextAreaProps['validated']}
        autoResize={values.autoResize as boolean}
        isDisabled={values.isDisabled as boolean}
      />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Text area é para <b>texto longo</b>, como descrições, observações e certificados colados.
        </>
      }
      sections={[
        {
          title: 'Qual campo',
          good: { caption: 'Várias linhas cabem e dá para revisar.', node: <TextArea aria-label="Motivo" defaultValue={'O serviço reinicia sozinho.\nAcontece desde a última atualização.'} /> },
          bad: { caption: 'Um campo de uma linha esconde o que foi escrito.', node: <input aria-label="Motivo" defaultValue="O serviço reinicia sozinho. Acontece desde a última atualização." /> },
        },
      ]}
      tips={['Dê altura inicial parecida com o tamanho esperado da resposta.', 'Para código, use o Code editor.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['TextArea'],
      body: jsx('TextArea', [
        { text: 'aria-label="Descrição"' },
        str('resizeOrientation', v.resizeOrientation, 'both'),
        str('validated', v.validated, 'default'),
        flag('autoResize', v.autoResize),
        flag('isDisabled', v.isDisabled),
      ]),
    }),
  props: propTable<TextAreaProps>()([
    { name: 'value', type: 'string | number', default: '—', description: 'Valor.' },
    { name: 'onChange', type: '(event, value) => void', default: '—', description: 'A cada mudança.' },
    { name: 'resizeOrientation', type: "'both' | 'vertical' | 'horizontal' | 'none'", default: "'both'", description: 'Como a pessoa pode redimensionar.' },
    { name: 'autoResize', type: 'boolean', default: '—', description: 'Cresce com o conteúdo.' },
    { name: 'validated', type: "'default' | 'success' | 'warning' | 'error'", default: "'default'", description: 'Validação.' },
    { name: 'isRequired', type: 'boolean', default: '—', description: 'Obrigatório.' },
    { name: 'isDisabled', type: 'boolean', default: '—', description: 'Desativa.' },
    { name: 'readOnlyVariant', type: "'default' | 'plain'", default: '—', description: 'Somente leitura.' },
  ]),
}

export default doc
