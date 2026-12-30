import Button from '@cloudscape-design/components/button'
import ButtonDropdown from '@cloudscape-design/components/button-dropdown'
import Icon from '@cloudscape-design/components/icon'
import ItemCard, { type ItemCardProps } from '@cloudscape-design/components/item-card'
import { propTable } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on, opt } from '../kit'

function Demo({ values }: { values: Values }) {
  return (
    <div className="cs-field">
      <ItemCard
        variant={values.variant as ItemCardProps['variant']}
        header={String(values.title)}
        description={values.description ? 'Atualizado há 2 dias' : undefined}
        icon={values.icon ? <Icon name="file" /> : undefined}
        actions={values.actions ? <ButtonDropdown variant="icon" ariaLabel="Ações do arquivo" items={[{ id: 'baixar', text: 'Baixar' }, { id: 'excluir', text: 'Excluir' }]} /> : undefined}
        footer={values.footer ? <Button>Abrir</Button> : undefined}
        disableContentPaddings={values.disableContentPaddings as boolean}
      >
        {opt(values.content)}
      </ItemCard>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('variant', 'Variante', 'default', [
      ['default', 'Padrão', 'Direto sobre o fundo da aplicação.'],
      ['embedded', 'Embutido', 'Dentro de outro contêiner.'],
    ]),
    txt('title', 'Título', 'relatorio.csv', { prop: 'header' }),
    txt('content', 'Conteúdo', 'Uso das filas no último mês.', { prop: 'children' }),
    bool('description', 'Descrição', true),
    bool('icon', 'Ícone', true, { prop: 'icon' }),
    bool('actions', 'Menu de ações', true, { prop: 'actions' }),
    bool('footer', 'Rodapé', false, { prop: 'footer' }),
    bool('disableContentPaddings', 'Conteúdo sem margem'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Um <b>item só</b>, em formato estruturado: um arquivo, um recurso, um produto ou algo gerado por IA. Para uma coleção
          com seleção, use Cards.
        </>
      }
      sections={[
        {
          title: 'Ações',
          good: { caption: 'Ações reunidas num menu, sem disputar com o título.', node: <Demo values={{ title: 'relatorio.csv', icon: true, actions: true, content: 'Uso das filas.' }} /> },
          bad: { caption: 'Um cartão sem conteúdo não justifica a caixa.', node: <Demo values={{ title: 'relatorio.csv' }} /> },
        },
      ]}
      tips={['Use a variante embutida dentro de contêineres, para não somar duas bordas fortes.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['ItemCard', ...(v.icon ? ['Icon'] : []), ...(v.actions ? ['ButtonDropdown'] : []), ...(v.footer ? ['Button'] : [])],
      body: [
        '<ItemCard',
        on('variant', v.variant !== 'default', `  variant="${v.variant}"`),
        `  header={${JSON.stringify(v.title)}}`,
        on('description', v.description, '  description="Atualizado há 2 dias"'),
        on('icon', v.icon, '  icon={<Icon name="file" />}'),
        on('actions', v.actions, "  actions={<ButtonDropdown variant=\"icon\" ariaLabel=\"Ações\" items={[{ id: 'baixar', text: 'Baixar' }]} />}"),
        on('footer', v.footer, '  footer={<Button>Abrir</Button>}'),
        on('disableContentPaddings', v.disableContentPaddings, '  disableContentPaddings'),
        '>',
        on('content', v.content, `  {${JSON.stringify(v.content)}}`),
        '</ItemCard>',
      ],
    }),
  props: propTable<ItemCardProps>()([
    { name: 'header', type: 'ReactNode', default: '—', description: 'Nome do item.' },
    { name: 'description', type: 'ReactNode', default: '—', description: 'Texto de apoio.' },
    { name: 'icon', type: 'ReactNode', default: '—', description: 'Ícone junto ao título.' },
    { name: 'actions', type: 'ReactNode', default: '—', description: 'Ações do item.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Conteúdo.' },
    { name: 'footer', type: 'ReactNode', default: '—', description: 'Rodapé.' },
    { name: 'variant', type: "'default' | 'embedded'", default: "'default'", description: 'Aparência.' },
    { name: 'fitHeight', type: 'boolean', default: 'false', description: 'Ocupa a altura disponível.' },
    { name: 'disableContentPaddings', type: 'boolean', default: 'false', description: 'Conteúdo sem margem.' },
  ]),
}

export default doc
