import { ClipboardCopy, type ClipboardCopyProps } from '@patternfly/react-core'
import { flag, jsx, propTable, str, text } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const tips = { hoverTip: 'Copiar', clickTip: 'Copiado', copyAriaLabel: 'Copiar para a área de transferência', textAriaLabel: 'Texto a copiar', toggleAriaLabel: 'Mostrar o texto todo' }

const Demo = ({ values }: { values: Values }) => (
  <ClipboardCopy
    key={`${values.variant}${values.value}${values.isExpanded}`}
    {...tips}
    variant={values.variant as ClipboardCopyProps['variant']}
    isReadOnly={values.isReadOnly as boolean}
    isExpanded={values.isExpanded as boolean}
    isCode={values.isCode as boolean}
    isBlock={values.isBlock as boolean}
    truncation={values.truncation as boolean}
  >
    {String(values.value)}
  </ClipboardCopy>
)

const doc: ComponentDoc = {
  controls: [
    choice('variant', 'Variante', 'inline', [
      ['inline', 'Campo', 'Uma linha num campo com botão.'],
      ['expansion', 'Expansível', 'Texto longo que abre num painel.'],
      ['inline-compact', 'No texto', 'Versão leve, dentro de uma frase ou lista.'],
    ]),
    txt('value', 'Conteúdo', 'oc login --server=https://api.exemplo.test:6443', { prop: 'children' }),
    bool('isReadOnly', 'Só leitura', false, { hint: 'Sem isso, a pessoa pode editar antes de copiar.' }),
    bool('isExpanded', 'Começa aberto', false, { hint: 'Na variante expansível.' }),
    bool('isCode', 'É código', false),
    bool('isBlock', 'Em bloco', false, { hint: 'Na variante no texto.' }),
    bool('truncation', 'Truncar', false, { hint: 'Na variante no texto.' }),
  ],
  Preview: ({ values }) => (
    <div className="ptf-wide">
      <Demo values={values} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Clipboard copy deixa a pessoa <b>copiar sem selecionar</b>: chaves, comandos e endereços, com menos erro de
          digitação.
        </>
      }
      sections={[
        {
          title: 'O que copiar',
          good: { caption: 'Um valor exato que será colado em outro lugar.', node: <ClipboardCopy {...tips} isReadOnly>chave-4f9c-2b71-a0e3</ClipboardCopy> },
          bad: { caption: 'Texto comum não precisa de botão de copiar.', node: <ClipboardCopy {...tips} isReadOnly>Bem-vindo ao painel</ClipboardCopy> },
        },
      ]}
      tips={['A dica do botão muda depois do clique e confirma a cópia.', 'A variante no texto aceita ações extras (additionalActions).']}
    />
  ),
  code: (v) =>
    example({
      imports: ['ClipboardCopy'],
      body: jsx(
        'ClipboardCopy',
        [
          str('variant', v.variant, 'inline'),
          { text: 'hoverTip="Copiar"' },
          { text: 'clickTip="Copiado"' },
          flag('isReadOnly', v.isReadOnly),
          flag('isExpanded', v.isExpanded),
          flag('isCode', v.isCode),
          flag('isBlock', v.isBlock),
          flag('truncation', v.truncation),
        ],
        [text('value', v.value)],
      ),
    }),
  props: propTable<ClipboardCopyProps>()([
    { name: 'children', type: 'string | string[]', default: '—', description: 'O texto copiado.' },
    { name: 'variant', type: "'inline' | 'expansion' | 'inline-compact'", default: "'inline'", description: 'Formato.' },
    { name: 'isReadOnly', type: 'boolean', default: 'false', description: 'Impede edição.' },
    { name: 'isExpanded', type: 'boolean', default: 'false', description: 'Começa aberto.' },
    { name: 'isCode', type: 'boolean', default: 'false', description: 'Fonte monoespaçada.' },
    { name: 'isBlock', type: 'boolean', default: 'false', description: 'Ocupa a linha, na variante compacta.' },
    { name: 'truncation', type: 'boolean | TruncateProps', default: '—', description: 'Corta texto longo, na variante compacta.' },
    { name: 'hoverTip', type: 'string', default: "'Copy to clipboard'", description: 'Dica antes do clique.' },
    { name: 'clickTip', type: 'string', default: "'Successfully copied to clipboard!'", description: 'Dica depois do clique.' },
    { name: 'onCopy', type: '(event, text) => void', default: 'copia o texto', description: 'Troca o comportamento de copiar.' },
    { name: 'additionalActions', type: 'ReactNode', default: '—', description: 'Ações extras na variante compacta.' },
  ]),
}

export default doc
