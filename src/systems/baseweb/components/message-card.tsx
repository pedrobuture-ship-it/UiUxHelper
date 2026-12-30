import { useState } from 'react'
import { MessageCard, type MessageCardProps } from 'baseui/message-card'
import { jsx, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import { landscape } from '../../media'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

function Demo({ values }: { values: Values }) {
  const [clicks, setClicks] = useState(0)
  return (
    <div style={{ width: 340, maxWidth: '100%' }}>
      <MessageCard
        heading={String(values.heading)}
        paragraph={String(values.paragraph)}
        buttonLabel={String(values.buttonLabel)}
        buttonKind={values.buttonKind as MessageCardProps['buttonKind']}
        image={values.image === 'none' ? undefined : { src: landscape, layout: values.image as 'top' | 'trailing', ariaLabel: 'Montanhas ao sol' }}
        onClick={() => setClicks(clicks + 1)}
        onDismiss={values.dismiss ? () => {} : undefined}
      />
      <p role="status" style={{ textAlign: 'center' }}>{clicks ? `Cartão acionado ${clicks}×` : 'O cartão inteiro é um botão.'}</p>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('heading', 'Título', 'Viaje por menos'),
    txt('paragraph', 'Texto', 'Planos a partir de R$ 9,90 por mês.'),
    txt('buttonLabel', 'Ação', 'Conhecer'),
    choice('buttonKind', 'Tipo da ação', 'secondary', [['secondary', 'Botão'], ['tertiary', 'Texto']]),
    choice('image', 'Imagem', 'top', [['none', 'Sem'], ['top', 'No topo'], ['trailing', 'Ao lado']]),
    bool('dismiss', 'Pode fechar', false, { prop: 'onDismiss' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="Cartão de divulgação: uma mensagem, uma imagem e um único destino." tips={['O clique vale no cartão todo; não ponha outros links dentro.', 'Confira o contraste ao trocar a cor de fundo e ajuste backgroundColorType.']} />,
  code: (v) =>
    example({
      from: 'message-card',
      imports: ['MessageCard'],
      body: jsx('MessageCard', [
        str('heading', v.heading, ''),
        str('paragraph', v.paragraph, ''),
        str('buttonLabel', v.buttonLabel, ''),
        str('buttonKind', v.buttonKind, 'secondary'),
        v.image !== 'none' && { key: 'image', text: `image={{ src: '/oferta.jpg', layout: '${v.image}', ariaLabel: 'Montanhas ao sol' }}` },
        { text: 'onClick={() => {}}' },
        !!v.dismiss && { key: 'dismiss', text: 'onDismiss={() => {}}' },
      ]),
    }),
  props: propTable<MessageCardProps>()([
    { name: 'onClick', type: '(evento) => void', default: 'obrigatório', description: 'Clique no cartão.' },
    { name: 'heading', type: 'nó', default: '—', description: 'Título.' },
    { name: 'paragraph', type: 'nó', default: '—', description: 'Texto.' },
    { name: 'buttonLabel', type: 'nó', default: '—', description: 'Texto da ação.' },
    { name: 'buttonKind', type: "'secondary' | 'tertiary'", default: "'secondary'", description: 'Aparência da ação.' },
    { name: 'image', type: '{ src, layout, ariaLabel }', default: '—', description: 'Imagem no topo ou ao lado.' },
    { name: 'backgroundColor', type: 'string', default: 'branco', description: 'Cor de fundo.' },
    { name: 'backgroundColorType', type: "'light' | 'dark'", default: '—', description: 'Diz se o fundo é claro ou escuro.' },
    { name: 'onDismiss', type: '(evento) => void', default: '—', description: 'Mostra o botão de fechar.' },
  ]),
}
export default doc
