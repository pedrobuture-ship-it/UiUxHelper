import Icon from '@cloudscape-design/components/icon'
import Token, { type TokenProps } from '@cloudscape-design/components/token'
import { useState } from 'react'
import Button from '@cloudscape-design/components/button'
import { propTable } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on, opt, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [dismissed, setDismissed] = useState(false)
  if (dismissed) return <Button onClick={() => setDismissed(false)}>Recolocar</Button>
  return (
    <Token
      variant={values.variant as TokenProps['variant']}
      label={String(values.label)}
      description={values.description ? 'Fila padrão' : undefined}
      labelTag={opt(values.labelTag)}
      tags={values.tags ? ['produção', 'sul'] : undefined}
      icon={values.icon ? <Icon name="envelope" /> : undefined}
      disabled={values.disabled as boolean}
      readOnly={values.readOnly as boolean}
      dismissLabel={values.dismissible ? `Remover ${values.label}` : undefined}
      onDismiss={values.dismissible ? () => setDismissed(true) : undefined}
    />
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('variant', 'Variante', 'normal', [
      ['normal', 'Normal', 'Com borda e detalhes.'],
      ['inline', 'Na linha', 'Compacta, no meio do texto.'],
    ]),
    txt('label', 'Texto', 'pedidos'),
    txt('labelTag', 'Marca ao lado', ''),
    bool('description', 'Descrição'),
    bool('tags', 'Etiquetas', false, { prop: 'tags' }),
    bool('icon', 'Ícone', false, { prop: 'icon' }),
    bool('dismissible', 'Pode remover', true, { prop: 'onDismiss' }),
    bool('disabled', 'Desativado'),
    bool('readOnly', 'Só leitura'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Representa <b>um item</b> ou um dado de forma compacta, como algo selecionado ou uma variável.
        </>
      }
      sections={[
        {
          title: 'Texto',
          good: { caption: 'Curto, com o nome do item.', node: <Demo values={{ label: 'pedidos', dismissible: true }} /> },
          bad: { caption: 'Uma frase não cabe num token.', node: <Demo values={{ label: 'a fila que recebe os pedidos da loja virtual', dismissible: true }} /> },
        },
      ]}
      tips={['Ícones ajudam a distinguir tipos; não os use só para enfeitar.', 'Para um rótulo que não se remove, veja Badge.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Token', ...(v.icon ? ['Icon'] : [])],
      extraImports: [!!v.dismissible && useStateImport],
      setup: [!!v.dismissible && 'const [dismissed, setDismissed] = useState(false)', !!v.dismissible && 'if (dismissed) return null'],
      body: [
        '<Token',
        on('variant', v.variant !== 'normal', `  variant="${v.variant}"`),
        `  label={${JSON.stringify(v.label)}}`,
        on('description', v.description, '  description="Fila padrão"'),
        on('labelTag', v.labelTag, `  labelTag={${JSON.stringify(v.labelTag)}}`),
        on('tags', v.tags, "  tags={['produção', 'sul']}"),
        on('icon', v.icon, '  icon={<Icon name="envelope" />}'),
        on('disabled', v.disabled, '  disabled'),
        on('readOnly', v.readOnly, '  readOnly'),
        on('dismissible', v.dismissible, `  dismissLabel="Remover"`),
        on('dismissible', v.dismissible, '  onDismiss={() => setDismissed(true)}'),
        '/>',
      ],
    }),
  props: propTable<TokenProps>()([
    { name: 'label', type: 'ReactNode', default: '—', description: 'O texto.' },
    { name: 'variant', type: "'normal' | 'inline'", default: "'normal'", description: 'Aparência.' },
    { name: 'description', type: 'string', default: '—', description: 'Detalhe.' },
    { name: 'labelTag', type: 'string', default: '—', description: 'Marca ao lado do texto.' },
    { name: 'tags', type: 'ReadonlyArray<string>', default: '—', description: 'Etiquetas.' },
    { name: 'icon', type: 'ReactNode', default: '—', description: 'Ícone.' },
    { name: 'onDismiss', type: '() => void', default: '—', description: 'Mostra o botão de remover.' },
    { name: 'dismissLabel', type: 'string', default: '—', description: 'Nome do botão de remover.' },
    { name: 'disabled', type: 'boolean', default: '—', description: 'Desativado.' },
    { name: 'readOnly', type: 'boolean', default: '—', description: 'Só leitura.' },
    { name: 'tooltipContent', type: 'string', default: '—', description: 'Dica quando o texto é cortado.' },
  ]),
}

export default doc
