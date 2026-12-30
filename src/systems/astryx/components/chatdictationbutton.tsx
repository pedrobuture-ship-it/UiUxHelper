import { useState } from 'react'
import { ChatComposer, ChatDictationButton, useChatDictation, type ChatDictationButtonProps } from '@astryxdesign/core/Chat'
import { Text } from '@astryxdesign/core/Text'
import { jsx, propTable, raw } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [text, setText] = useState('')
  const [failed, setFailed] = useState(false)
  const dictation = useChatDictation({
    lang: 'pt-BR',
    hasSounds: Boolean(values.hasSounds),
    onResult: (t) => setText((old) => `${old} ${t}`.trim()),
    onError: () => setFailed(true),
  })
  return (
    <div className="ax-wide">
      <ChatComposer
        placeholder="Fale ou escreva"
        value={text}
        onChange={setText}
        onSubmit={() => setText('')}
        sendActions={<ChatDictationButton dictation={dictation} size={values.size as ChatDictationButtonProps['size']} isHiddenWhenUnsupported={false} />}
      />
      <Text type="supporting" as="p">
        {!dictation.isSupported ? 'Este navegador não tem reconhecimento de fala: o botão fica desativado.' : failed ? 'Não foi possível ouvir. Confira a permissão do microfone.' : 'O navegador pede permissão para usar o microfone.'}
      </Text>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [choice('size', 'Tamanho', 'md', [['sm', 'P'], ['md', 'M']]), bool('hasSounds', 'Sons ao começar e parar')],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>ChatDictationButton liga e desliga o <b>ditado por voz</b> na caixa de escrever, junto do gancho useChatDictation.</>}
      tips={[
        'Coloque em sendActions, ao lado do envio.',
        'Depende do reconhecimento de fala do navegador; alguns mandam o áudio para um serviço de terceiros. Avise quem usa.',
        'Trate onError: é o único sinal de que o microfone foi negado.',
        'Por padrão o botão some onde não há suporte.',
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['ChatComposer', 'ChatDictationButton', 'useChatDictation'],
      extraImports: [useStateImport],
      setup: [
        "const [text, setText] = useState('')",
        `const dictation = useChatDictation({ lang: 'pt-BR'${v.hasSounds ? ', hasSounds: true' : ''}, onResult: (t) => setText((old) => \`\${old} \${t}\`.trim()) })`,
      ],
      body: jsx('ChatComposer', [
        raw('value', true, 'value={text}'),
        raw('change', true, 'onChange={setText}'),
        raw('submit', true, "onSubmit={() => setText('')}"),
        raw('size', true, `sendActions={<ChatDictationButton dictation={dictation}${v.size === 'sm' ? ' size="sm"' : ''} />}`),
      ]),
    }),
  props: propTable<ChatDictationButtonProps>()([
    { name: 'dictation', type: 'UseSpeechRecognitionReturn', default: '—', description: 'O retorno de useChatDictation.' },
    { name: 'size', type: "'sm' | 'md'", default: "'md'", description: 'Tamanho.' },
    { name: 'isHiddenWhenUnsupported', type: 'boolean', default: 'true', description: 'Esconde sem suporte; false mostra desativado.' },
    { name: 'label', type: 'string', default: 'traduzido', description: 'Nome acessível.' },
  ]),
}

export default doc
