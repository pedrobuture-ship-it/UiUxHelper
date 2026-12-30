import { Button } from '@astryxdesign/core/Button'
import { EmptyState, type EmptyStateProps } from '@astryxdesign/core/EmptyState'
import { Icon } from '@astryxdesign/core/Icon'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, lucide } from '../kit'
import { Inbox } from 'lucide-react'

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Título', 'Nenhum pedido ainda'),
    txt('description', 'Explicação', 'Os pedidos da loja aparecem aqui.'),
    bool('icon', 'Ícone', true),
    bool('actions', 'Ação', true),
    bool('isCompact', 'Compacto'),
  ],
  Preview: ({ values }) => (
    <EmptyState
      title={String(values.title)}
      description={String(values.description) || undefined}
      icon={values.icon ? <Icon icon={Inbox} size="lg" /> : undefined}
      actions={values.actions ? <Button label="Criar pedido" variant="primary" /> : undefined}
      isCompact={values.isCompact as boolean}
    />
  ),
  Usage: () => (
    <Usage
      intro={<>EmptyState ocupa o lugar de uma área <b>sem dados</b> e diz o que fazer em seguida.</>}
      sections={[
        {
          title: 'Sem beco sem saída',
          good: { caption: 'Diz o que está vazio e oferece um caminho.', node: <EmptyState isCompact title="Nenhum resultado para “azul”" description="Tente outra palavra." actions={<Button label="Limpar busca" />} /> },
          bad: { caption: '"Sem dados" não explica nada.', node: <EmptyState isCompact title="Sem dados" /> },
        },
      ]}
      tips={['Erro que exige ação imediata é Banner, não estado vazio.', 'Ajuste headingLevel para o título caber no esquema da página.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['EmptyState', ...(v.icon ? ['Icon'] : []), ...(v.actions ? ['Button'] : [])],
      extraImports: [!!v.icon && lucide('Inbox')],
      body: jsx('EmptyState', [
        str('title', v.title),
        str('description', v.description, ''),
        flag('icon', v.icon, 'icon={<Icon icon={Inbox} size="lg" />}'),
        !!v.actions && line('actions={<Button label="Criar pedido" variant="primary" />}', 'actions'),
        flag('isCompact', v.isCompact),
      ]),
    }),
  props: propTable<EmptyStateProps>()([
    { name: 'title', type: 'string', default: '—', description: 'Mensagem principal.' },
    { name: 'description', type: 'string', default: '—', description: 'Contexto.' },
    { name: 'icon', type: 'ReactNode', default: '—', description: 'Enfeite acima do título.' },
    { name: 'actions', type: 'ReactNode', default: '—', description: 'Botões abaixo.' },
    { name: 'headingLevel', type: '1…6', default: '3', description: 'Nível do título no HTML.' },
    { name: 'isCompact', type: 'boolean', default: 'false', description: 'Para cartões e laterais.' },
  ]),
}

export default doc
