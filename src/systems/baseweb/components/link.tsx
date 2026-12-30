import { StyledLink } from 'baseui/link'
import { jsx, propTable, str, text } from '../../code'
import { txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [txt('label', 'Texto', 'Ver o recibo', { prop: 'children' }), txt('href', 'Endereço', '#/baseweb/link')],
  Preview: ({ values }) => (
    <p>
      Viagem concluída. <StyledLink href={String(values.href)}>{String(values.label)}</StyledLink>.
    </p>
  ),
  Usage: () => (
    <Usage
      intro="Link leva a outro lugar. Se a intenção é fazer algo, use um botão."
      sections={[
        {
          title: 'Texto do link',
          good: { caption: 'Diz o destino.', node: <StyledLink href="#/baseweb/link">Termos de uso</StyledLink> },
          bad: { caption: 'Sozinho, “aqui” não diz nada.', node: <StyledLink href="#/baseweb/link">aqui</StyledLink> },
        },
      ]}
    />
  ),
  code: (v) => example({ from: 'link', imports: ['StyledLink'], body: jsx('StyledLink', [str('href', v.href)], [text('label', v.label)]) }),
  props: propTable<{ href?: string; target?: string }>()([
    { name: 'href', type: 'string', default: '—', description: 'Destino.' },
    { name: 'target', type: 'string', default: '—', description: "Use '_blank' com rel='noreferrer'." },
  ]),
}
export default doc
