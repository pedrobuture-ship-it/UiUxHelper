import { MessageFeedback, type MessageFeedbackProps } from '@react-spectrum/ai'
import { useState } from 'react'
import { flag, jsx, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

function Demo({ v }: { v: Partial<Values> }) {
  const [value, setValue] = useState((v.defaultValue || null) as MessageFeedbackProps['value'])
  return (
    <div className="sp-col">
      <MessageFeedback
        aria-label="Avaliar a resposta"
        value={value}
        onChange={setValue}
        size={(v.size ?? 'M') as MessageFeedbackProps['size']}
        isDisabled={v.isDisabled as boolean}
      />
      <p role="status">{value === 'up' ? 'Marcada como boa.' : value === 'down' ? 'Marcada como ruim.' : 'Sem avaliação.'}</p>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('defaultValue', 'Começa marcado', '', [['', 'Nada'], ['up', 'Gostei'], ['down', 'Não gostei']]),
    choice('size', 'Tamanho', 'M', [['XS', 'PP'], ['S', 'P'], ['M', 'M'], ['L', 'G'], ['XL', 'GG']]),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo key={String(values.defaultValue)} v={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          MessageFeedback são os dois botões de <b>“gostei” e “não gostei”</b> de uma resposta. Só um fica marcado, e tocar de novo desmarca.
        </>
      }
      sections={[
        {
          title: 'Junto da resposta',
          good: { caption: 'Logo abaixo do texto avaliado, uma vez por resposta.', node: <Demo v={{ size: 'S' }} /> },
          bad: { caption: 'No topo da conversa, não se sabe o que está sendo avaliado.', node: <span>uma avaliação solta no cabeçalho</span> },
        },
      ]}
      tips={['Só peça a avaliação se alguém for usar a resposta dela.', 'Depois do “não gostei”, um campo opcional para dizer o motivo ajuda.']}
    />
  ),
  code: (v) =>
    example({
      ai: ['MessageFeedback'],
      body: jsx('MessageFeedback', [
        { text: 'aria-label="Avaliar a resposta"' },
        str('defaultValue', v.defaultValue, ''),
        str('size', v.size, 'M'),
        flag('isDisabled', v.isDisabled),
        { text: 'onChange={(value) => console.log(value)}' },
      ]),
    }),
  props: propTable<MessageFeedbackProps>()([
    { name: 'value', type: "'up' | 'down' | null", default: '—', description: 'Marcação controlada.' },
    { name: 'defaultValue', type: "'up' | 'down' | null", default: 'null', description: 'Marcação inicial.' },
    { name: 'onChange', type: '(value) => void', default: '—', description: 'Avisa a marcação nova.' },
    { name: 'size', type: "'XS' | 'S' | 'M' | 'L' | 'XL'", default: "'M'", description: 'Tamanho dos botões.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa os dois.' },
    { name: 'thumbUpLabel', type: 'string', default: 'traduzido pelo idioma', description: 'Nome do botão de “gostei”.' },
    { name: 'thumbDownLabel', type: 'string', default: 'traduzido pelo idioma', description: 'Nome do botão de “não gostei”.' },
  ]),
}

export default doc
