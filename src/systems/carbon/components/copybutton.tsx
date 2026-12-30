import { CopyButton } from '@carbon/react'
import type { ComponentProps } from 'react'
import { flag, jsx, num, propTable, str } from '../../code'
import { bool, choice, range, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = ComponentProps<typeof CopyButton>

const Demo = ({ values }: { values: Values }) => (
  <CopyButton
    iconDescription={String(values.iconDescription)}
    feedback={String(values.feedback)}
    feedbackTimeout={Number(values.feedbackTimeout)}
    align={values.align as Props['align']}
    disabled={values.disabled as boolean}
    onClick={() => navigator.clipboard.writeText('npm install @carbon/react')}
  />
)

const doc: ComponentDoc = {
  controls: [
    txt('iconDescription', 'Dica', 'Copiar comando'),
    txt('feedback', 'Confirmação', 'Copiado!'),
    range('feedbackTimeout', 'Duração (ms)', 2000, [500, 5000, 500]),
    choice('align', 'Posição', 'bottom', [['top', 'Acima'], ['bottom', 'Abaixo'], ['right', 'Direita']]),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro="Copia um texto e confirma na própria dica. Para trechos de código, o CodeSnippet já traz um."
      sections={[
        {
          title: 'Contexto',
          good: { caption: 'Ao lado do que será copiado.', node: <div className="row"><code>sk_exemplo_123</code><CopyButton iconDescription="Copiar chave" /></div> },
          bad: { caption: 'Solto, não se sabe o que copia.', node: <CopyButton iconDescription="Copiar" /> },
        },
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['CopyButton'],
      body: jsx('CopyButton', [str('iconDescription', v.iconDescription), str('feedback', v.feedback, 'Copied!'), num('feedbackTimeout', v.feedbackTimeout, 2000), str('align', v.align, 'bottom'), flag('disabled', v.disabled), { key: 'x', text: 'onClick={() => navigator.clipboard.writeText(texto)}' }]),
      setup: [{ text: "const texto = 'npm install @carbon/react'" }],
    }),
  props: propTable<Props>()([
    { name: 'iconDescription', type: 'string', default: "'Copy to clipboard'", description: 'Nome acessível e dica.' },
    { name: 'feedback', type: 'string', default: "'Copied!'", description: 'Mensagem depois de copiar.' },
    { name: 'feedbackTimeout', type: 'number', default: '2000', description: 'Tempo da confirmação, em ms.' },
    { name: 'onClick', type: 'MouseEventHandler', default: '—', description: 'Onde você faz a cópia de fato.' },
    { name: 'align', type: 'PopoverAlignment', default: "'bottom'", description: 'Posição da dica.' },
  ]),
}
export default doc
