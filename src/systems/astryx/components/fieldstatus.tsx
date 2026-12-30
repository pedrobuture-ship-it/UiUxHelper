import { FieldStatus, type FieldStatusProps } from '@astryxdesign/core/FieldStatus'
import { jsx, propTable, str } from '../../code'
import { choice, txt, variant } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    variant('type', 'Tipo', 'error', { error: 'Precisa corrigir.', warning: 'Vale conferir.', success: 'Está certo.' }),
    txt('message', 'Mensagem', 'Use pelo menos 8 caracteres.'),
    choice('variant', 'Forma', 'detached', [['detached', 'Solta'], ['attached', 'Colada ao campo']]),
  ],
  Preview: ({ values }) => (
    <div className="ax-narrow">
      <FieldStatus type={values.type as FieldStatusProps['type']} message={String(values.message)} variant={values.variant as FieldStatusProps['variant']} />
    </div>
  ),
  Sample: ({ option }) => <FieldStatus type={option as FieldStatusProps['type']} message="Texto" variant="detached" />,
  Usage: () => (
    <Usage
      intro={<>FieldStatus é a <b>mensagem de validação</b> de um campo. Os campos do sistema já a usam pela prop status; avulsa, serve a controles próprios.</>}
      sections={[
        {
          title: 'Mensagem',
          good: { caption: 'Diz como resolver.', node: <FieldStatus type="error" message="A data precisa ser depois de hoje." variant="detached" /> },
          bad: { caption: 'Só o código não ajuda.', node: <FieldStatus type="error" message="ERR_042" variant="detached" /> },
        },
      ]}
      tips={['Dê um id e aponte o aria-describedby do controle para ele.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['FieldStatus'],
      body: jsx('FieldStatus', [str('type', v.type), str('message', v.message), str('variant', v.variant, 'attached')]),
    }),
  props: propTable<FieldStatusProps>()([
    { name: 'type', type: "'error' | 'warning' | 'success'", default: '—', description: 'Gravidade.' },
    { name: 'message', type: 'string', default: '—', description: 'Texto.' },
    { name: 'variant', type: "'attached' | 'detached'", default: "'attached'", description: 'Colada ou solta.' },
    { name: 'id', type: 'string', default: '—', description: 'Para aria-describedby.' },
  ]),
}

export default doc
