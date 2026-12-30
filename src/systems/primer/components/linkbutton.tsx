import { LinkButton, type LinkButtonProps } from '@primer/react'
import { LinkExternalIcon } from '@primer/octicons-react'
import { flag, jsx, propTable, str, text } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, icons } from '../kit'

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Texto', 'Ver documentação', { prop: 'children' }),
    choice('variant', 'Variante', 'default', ['default', 'primary', 'invisible', 'danger']),
    choice('size', 'Tamanho', 'medium', [['small', 'P'], ['medium', 'M'], ['large', 'G']]),
    bool('external', 'Ícone de link externo', true, { prop: 'trailingVisual' }),
    bool('block', 'Largura total'),
  ],
  Preview: ({ values }) => (
    <div style={{ display: 'flex', justifyContent: 'center', width: values.block ? 280 : undefined }}>
      <LinkButton
        href="#/primer/linkbutton"
        variant={values.variant as LinkButtonProps['variant']}
        size={values.size as LinkButtonProps['size']}
        trailingVisual={values.external ? LinkExternalIcon : undefined}
        block={values.block as boolean}
      >
        {String(values.label)}
      </LinkButton>
    </div>
  ),
  Usage: () => <Usage intro="Um link com cara de botão: leva a outro lugar, mas precisa de destaque." tips={['Se a ação muda algo na página, é um Button.', 'Sempre com href, para abrir em outra aba funcionar.']} />,
  code: (v) =>
    example({
      imports: ['LinkButton'],
      extraImports: [icons('external', v.external, 'LinkExternalIcon')],
      body: jsx('LinkButton', [{ text: 'href="/docs"' }, str('variant', v.variant, 'default'), str('size', v.size, 'medium'), !!v.external && { key: 'external', text: 'trailingVisual={LinkExternalIcon}' }, flag('block', v.block)], [text('label', v.label)]),
    }),
  props: propTable<LinkButtonProps>()([
    { name: 'href', type: 'string', default: '—', description: 'Destino.' },
    { name: 'variant', type: "'default' | 'primary' | 'invisible' | 'danger'", default: "'default'", description: 'Ênfase.' },
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", description: 'Altura.' },
    { name: 'leadingVisual', type: 'ícone', default: '—', description: 'Antes do texto.' },
    { name: 'trailingVisual', type: 'ícone', default: '—', description: 'Depois do texto.' },
    { name: 'block', type: 'boolean', default: 'false', description: 'Ocupa a largura.' },
  ]),
}
export default doc
