import { BrButton, BrCard, type BrCardProps } from '@govbr-ds/react-components'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const avatar = { type: 'letter' as const, src: 'M', title: 'Maria Exemplo' }
const text = 'Acompanhe o andamento e os documentos pendentes.'

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Título', 'Pedido 2026-0001'),
    txt('subtitle', 'Subtítulo', 'Segunda via de documento'),
    bool('avatar', 'Avatar'),
    bool('footer', 'Rodapé com ação', true),
    bool('menu', 'Menu de ações', false, { prop: 'menuActions' }),
    bool('hover', 'Realce ao passar o mouse'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div style={{ width: '100%', maxWidth: 340, textAlign: 'left' }}>
      <BrCard
        title={String(values.title)}
        subtitle={String(values.subtitle)}
        avatar={values.avatar ? avatar : undefined}
        footer={values.footer ? <BrButton primary size="small">Ver detalhes</BrButton> : undefined}
        menuActions={values.menu ? [{ label: 'Imprimir', onClick: () => {} }, { label: 'Arquivar', onClick: () => {} }] : undefined}
        hover={values.hover as boolean}
        disabled={values.disabled as boolean}
      >
        {text}
      </BrCard>
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Cartão reúne <b>um assunto</b> e suas ações num bloco, para comparar itens do mesmo tipo.
        </>
      }
      sections={[
        {
          title: 'Um assunto',
          good: { caption: 'Cada cartão é um pedido.', node: <BrCard title="Pedido 1" subtitle="Em análise">Documento de identidade.</BrCard> },
          bad: { caption: 'Assuntos sem relação no mesmo cartão.', node: <BrCard title="Diversos">Seu pedido, a previsão do tempo e um aviso de vacinação.</BrCard> },
        },
      ]}
      tips={['Uma ação principal por cartão.', 'Para muitos campos por item, uma tabela compara melhor.']}
    />
  ),
  code: (v) =>
    example({
      imports: v.footer ? ['BrButton', 'BrCard'] : ['BrCard'],
      body: jsx(
        'BrCard',
        [
          str('title', v.title),
          str('subtitle', v.subtitle),
          !!v.avatar && { key: 'avatar', text: "avatar={{ type: 'letter', src: 'M', title: 'Maria' }}" },
          !!v.footer && { key: 'footer', text: 'footer={<BrButton primary>Ver detalhes</BrButton>}' },
          !!v.menu && { key: 'menu', text: "menuActions={[{ label: 'Imprimir', onClick: print }]}" },
          flag('hover', v.hover),
          flag('disabled', v.disabled),
        ],
        [line(text)],
      ),
    }),
  props: propTable<BrCardProps>()([
    { name: 'title', type: 'string', default: '—', description: 'Título.' },
    { name: 'subtitle', type: 'string', default: '—', description: 'Subtítulo.' },
    { name: 'avatar', type: 'BrAvatarProps', default: '—', description: 'Avatar no cabeçalho.' },
    { name: 'footer', type: 'ReactNode', default: '—', description: 'Área de ações.' },
    { name: 'menuActions', type: '{ label, onClick }[]', default: '—', description: 'Menu no canto.' },
    { name: 'hover', type: 'boolean', default: 'false', description: 'Realce ao passar o mouse.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa.' },
    { name: 'fixedHeight', type: 'boolean', default: 'false', description: 'Altura fixa, com rolagem.' },
  ]),
}

export default doc
