import ActionCard, { type ActionCardProps } from '@cloudscape-design/components/action-card'
import Icon from '@cloudscape-design/components/icon'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on } from '../kit'

const toProps = (v: Values): Partial<ActionCardProps> => ({
  variant: v.variant as ActionCardProps['variant'],
  iconVerticalAlignment: v.iconVerticalAlignment as ActionCardProps['iconVerticalAlignment'],
  disabled: v.disabled as boolean,
})

const card = (header: string, text: string) => (
  <ActionCard header={header} description={text} icon={<Icon name="angle-right" />} />
)

const doc: ComponentDoc = {
  controls: [
    txt('header', 'Título', 'Criar um banco de dados'),
    txt('description', 'Descrição', 'Escolha o motor, o tamanho e a rede.'),
    txt('text', 'Conteúdo', 'Leva cerca de cinco minutos.', { prop: 'children' }),
    choice('variant', 'Variante', 'default', [
      ['default', 'Padrão', 'Direto sobre o fundo da aplicação.'],
      ['embedded', 'Embutida', 'Dentro de outro componente, como a prévia de um resultado.'],
    ]),
    bool('icon', 'Ícone', true, { hint: 'Reforça o que o clique faz.' }),
    choice('iconVerticalAlignment', 'Alinhamento do ícone', 'top', [
      ['top', 'Topo'],
      ['center', 'Centro'],
    ]),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div className="cs-field">
      <ActionCard
        {...toProps(values)}
        header={String(values.header)}
        ariaLabel={values.header ? undefined : 'Cartão de ação'}
        description={String(values.description) || undefined}
        icon={values.icon ? <Icon name="angle-right" /> : undefined}
      >
        {String(values.text) || undefined}
      </ActionCard>
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          O cartão inteiro é <b>uma ação</b>. Serve quando há conteúdo estruturado e clicar em qualquer ponto faz a mesma
          coisa.
        </>
      }
      sections={[
        {
          title: 'Uma ação só',
          good: { caption: 'O título diz o que acontece ao clicar.', node: card('Importar dados', 'A partir de um arquivo CSV.') },
          bad: { caption: 'Sem ação clara, o cartão é só um contêiner.', node: card('Informações', 'Vários assuntos diferentes.') },
        },
      ]}
      tips={[
        'Não coloque botões nem links dentro do cartão.',
        'Para selecionar itens, use Item card; para enviar um formulário, use Button.',
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['ActionCard', ...(v.icon ? ['Icon'] : [])],
      body: jsx(
        'ActionCard',
        [
          str('header', v.header),
          str('description', v.description, ''),
          str('variant', v.variant, 'default'),
          on('icon', v.icon, 'icon={<Icon name="angle-right" />}'),
          str('iconVerticalAlignment', v.iconVerticalAlignment, 'top'),
          flag('disabled', v.disabled),
          { text: 'onClick={() => console.log("escolhido")}' },
        ],
        v.text ? [line(JSON.stringify(v.text).replace(/^"([^"{}<>&\\]*)"$/, '$1').replace(/^".*"$/, '{$&}'), 'text')] : undefined,
      ),
    }),
  props: propTable<ActionCardProps>()([
    { name: 'header', type: 'ReactNode', default: '—', description: 'Título do cartão.' },
    { name: 'description', type: 'ReactNode', default: '—', description: 'Texto de apoio abaixo do título.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Conteúdo do corpo.' },
    { name: 'icon', type: 'ReactNode', default: '—', description: 'Ícone ao lado do conteúdo.' },
    { name: 'variant', type: "'default' | 'embedded'", default: "'default'", description: 'Visual solto ou embutido.' },
    { name: 'iconVerticalAlignment', type: "'top' | 'center'", default: "'top'", description: 'Posição vertical do ícone.' },
    { name: 'href', type: 'string', default: '—', description: 'Torna o cartão um link.' },
    { name: 'onClick', type: '({ detail }) => void', default: '—', description: 'Chamado ao clicar.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Impede o clique.' },
    { name: 'ariaLabel', type: 'string', default: '—', description: 'Nome do cartão para o leitor de tela.' },
  ]),
}

export default doc
