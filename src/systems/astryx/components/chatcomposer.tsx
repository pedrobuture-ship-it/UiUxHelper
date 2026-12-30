import { useState } from 'react'
import { Button } from '@astryxdesign/core/Button'
import { ChatComposer, ChatComposerDrawer, type ChatComposerProps } from '@astryxdesign/core/Chat'
import { IconButton } from '@astryxdesign/core/IconButton'
import { Text } from '@astryxdesign/core/Text'
import { Token } from '@astryxdesign/core/Token'
import { Paperclip } from 'lucide-react'
import { flag, jsx, propTable, raw, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lucide } from '../kit'

function Demo({ values }: { values: Values }) {
  const [sent, setSent] = useState('')
  const [files, setFiles] = useState(['pedidos.csv', 'notas.pdf'])
  const state = String(values.state)
  return (
    <div className="ax-wide">
      <ChatComposer
        placeholder={String(values.placeholder)}
        density={values.density as ChatComposerProps['density']}
        elevation={values.elevation as ChatComposerProps['elevation']}
        isDisabled={state === 'disabled'}
        isStopShown={state === 'stop'}
        onSubmit={setSent}
        onStop={() => setSent('(geração interrompida)')}
        status={state === 'error' || state === 'warning' ? { type: state, message: state === 'error' ? 'A mensagem não foi enviada.' : 'O limite do dia está quase no fim.' } : undefined}
        drawer={
          values.drawer && files.length > 0 ? (
            <ChatComposerDrawer label="anexos" count={files.length}>
              {files.map((f) => (
                <Token key={f} label={f} onRemove={() => setFiles((all) => all.filter((x) => x !== f))} />
              ))}
            </ChatComposerDrawer>
          ) : undefined
        }
        footerActions={values.actions ? <IconButton variant="ghost" size="sm" label="Anexar arquivo" tooltip="Anexar arquivo" icon={<Paperclip size={16} />} /> : undefined}
      />
      {sent && (
        <Text type="supporting" as="p">
          Enviado: {sent}
        </Text>
      )}
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('placeholder', 'Texto de apoio', 'Escreva uma mensagem'),
    choice('density', 'Densidade', 'balanced', [['compact', 'Compacta'], ['balanced', 'Equilibrada'], ['spacious', 'Folgada']]),
    choice('elevation', 'Sombra', 'low', [['low', 'Baixa'], ['none', 'Nenhuma']]),
    choice('state', 'Estado', '', [['', 'Pronta'], ['stop', 'Gerando'], ['disabled', 'Desativada'], ['error', 'Erro'], ['warning', 'Alerta']]),
    bool('drawer', 'Com gaveta de anexos', true),
    bool('actions', 'Com ação de anexar', true),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>ChatComposer é a <b>caixa de escrever</b>: rascunho, envio com Enter, botão que vira “parar” durante a resposta e áreas para anexos e ações.</>}
      sections={[
        {
          title: 'Ações ficam fora da gaveta',
          good: { caption: 'Anexar no rodapé: continua à mão com a gaveta fechada.', node: <ChatComposer onSubmit={() => {}} placeholder="Mensagem" footerActions={<Button size="sm" variant="ghost" label="Anexar" />} /> },
          bad: {
            caption: 'Botão dentro da gaveta some quando ela fecha.',
            node: (
              <ChatComposer
                onSubmit={() => {}}
                placeholder="Mensagem"
                drawer={
                  <ChatComposerDrawer label="itens">
                    <Button size="sm" label="Anexar" />
                  </ChatComposerDrawer>
                }
              />
            ),
          },
        },
      ]}
      tips={['Só mostre o botão de parar se houver como interromper (onStop).', 'Para menções e comandos, troque o campo por ChatComposerInput.', 'ChatSendButton substitui o botão de envio mantendo o estado da caixa.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['ChatComposer', ...(v.drawer ? ['ChatComposerDrawer', 'Token'] : []), ...(v.actions ? ['IconButton'] : [])],
      extraImports: [!!v.actions && lucide('Paperclip')],
      body: jsx('ChatComposer', [
        str('placeholder', v.placeholder),
        str('density', v.density, 'balanced'),
        str('elevation', v.elevation, 'low'),
        flag('isDisabled', v.state === 'disabled'),
        flag('isStopShown', v.state === 'stop'),
        raw('submit', true, 'onSubmit={(value) => console.log(value)}'),
        raw('state', v.state === 'stop', "onStop={() => console.log('parar')}"),
        raw('state', v.state === 'error', "status={{ type: 'error', message: 'A mensagem não foi enviada.' }}"),
        raw('state', v.state === 'warning', "status={{ type: 'warning', message: 'O limite do dia está quase no fim.' }}"),
        raw('drawer', v.drawer, 'drawer={<ChatComposerDrawer label="anexos" count={1}><Token label="pedidos.csv" onRemove={() => {}} /></ChatComposerDrawer>}'),
        raw('actions', v.actions, 'footerActions={<IconButton variant="ghost" size="sm" label="Anexar arquivo" icon={<Paperclip size={16} />} />}'),
      ]),
    }),
  props: propTable<ChatComposerProps>()([
    { name: 'onSubmit', type: '(value: string) => void', default: '—', description: 'Ao enviar.' },
    { name: 'onStop', type: '() => void', default: '—', description: 'Ao pedir para parar a resposta.' },
    { name: 'isStopShown', type: 'boolean', default: 'false', description: 'Troca enviar por parar.' },
    { name: 'value', type: 'string', default: '—', description: 'Rascunho controlado.' },
    { name: 'onChange', type: '(value: string) => void', default: '—', description: 'Mudança do rascunho.' },
    { name: 'placeholder', type: 'string', default: 'traduzido', description: 'Texto do campo vazio.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa tudo.' },
    { name: 'density', type: "'compact' | 'balanced' | 'spacious'", default: "'balanced'", description: 'Espaçamento.' },
    { name: 'elevation', type: "'none' | 'low'", default: "'low'", description: 'Sombra da caixa.' },
    { name: 'drawer', type: 'ReactNode', default: '—', description: 'Anexos e contexto acima do campo.' },
    { name: 'headerActions', type: 'ReactNode', default: '—', description: 'Ações no topo.' },
    { name: 'footerActions', type: 'ReactNode', default: '—', description: 'Ações embaixo, à esquerda.' },
    { name: 'sendActions', type: 'ReactNode', default: '—', description: 'Ações ao lado do envio.' },
    { name: 'status', type: "{ type: 'error' | 'warning'; message?: string }", default: '—', description: 'Aviso junto da caixa.' },
    { name: 'input', type: 'ReactNode', default: 'campo padrão', description: 'Campo próprio.' },
  ]),
}

export default doc
