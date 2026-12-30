import Avatar, { type AvatarProps } from '@cloudscape-design/chat-components/avatar'
import { propTable } from '../../code'
import { bool, choice, range, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on, opt } from '../kit'

function Demo({ values }: { values: Values }) {
  const ai = values.color === 'gen-ai'
  const name = ai ? 'Assistente' : 'Ana Souza'
  return (
    <Avatar
      color={values.color as AvatarProps['color']}
      iconName={ai ? 'gen-ai' : undefined}
      initials={ai ? undefined : opt(values.initials)?.slice(0, 2)}
      loading={values.loading as boolean}
      width={Number(values.width) || undefined}
      ariaLabel={name}
      tooltipText={values.tooltip ? name : undefined}
    />
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('color', 'Quem é', 'default', [
      ['default', 'Pessoa', 'Cor padrão.'],
      ['gen-ai', 'IA', 'Cor própria e ícone.'],
    ]),
    txt('initials', 'Iniciais', 'AS', { hint: 'Até duas letras; sem elas, mostra um ícone.' }),
    range('width', 'Tamanho', 40, [24, 80, 4]),
    bool('tooltip', 'Nome numa dica', true, { prop: 'tooltipText' }),
    bool('loading', 'Carregando'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Representa uma <b>pessoa ou uma IA</b> numa conversa.
        </>
      }
      sections={[
        {
          title: 'Identificação',
          good: { caption: 'Com o nome completo numa dica.', node: <Demo values={{ color: 'default', initials: 'AS', width: 40, tooltip: true }} /> },
          bad: { caption: 'Sem dica nem iniciais, não se sabe quem é.', node: <Demo values={{ color: 'default', width: 40 }} /> },
        },
      ]}
      tips={['Reserve a cor de IA para conteúdo gerado.']}
    />
  ),
  code: (v) => {
    const ai = v.color === 'gen-ai'
    return example({
      imports: ['Avatar'],
      body: [
        '<Avatar',
        on('color', ai, '  color="gen-ai"'),
        on('color', ai, '  iconName="gen-ai"'),
        on('initials', !ai && v.initials, `  initials={${JSON.stringify(String(v.initials).slice(0, 2))}}`),
        on('width', Number(v.width) !== 28, `  width={${v.width}}`),
        `  ariaLabel="${ai ? 'Assistente' : 'Ana Souza'}"`,
        on('tooltip', v.tooltip, `  tooltipText="${ai ? 'Assistente' : 'Ana Souza'}"`),
        on('loading', v.loading, '  loading'),
        '/>',
      ],
    })
  },
  props: propTable<AvatarProps>()([
    { name: 'ariaLabel', type: 'string', default: '—', description: 'Nome para leitor de tela.' },
    { name: 'initials', type: 'string', default: '—', description: 'Até duas letras.' },
    { name: 'iconName', type: 'IconProps.Name', default: "'user-profile'", description: 'Ícone.' },
    { name: 'imgUrl', type: 'string', default: '—', description: 'Foto.' },
    { name: 'color', type: "'default' | 'gen-ai'", default: "'default'", description: 'Pessoa ou IA.' },
    { name: 'tooltipText', type: 'string', default: '—', description: 'Nome numa dica.' },
    { name: 'width', type: 'number', default: '—', description: 'Tamanho em px.' },
    { name: 'loading', type: 'boolean', default: '—', description: 'Carregando.' },
  ]),
}

export default doc
