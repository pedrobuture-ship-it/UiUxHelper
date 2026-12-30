import { AttachFileMenuItem, InsertMenuButton, InsertTextMenuItem, PromptField, PromptFieldSubmitButton, PromptFieldToolbar, PromptFieldValue, PromptFieldVoiceButton, PromptTokenField, type PromptFieldProps } from '@react-spectrum/ai'
import { pencil } from '@react-spectrum/ai/loader'
import { Text } from '@react-spectrum/s2'
import CommentText from '@react-spectrum/s2/icons/CommentText'
import { style } from '@react-spectrum/s2/style' with { type: 'macro' }
import { useState } from 'react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, useStateImport } from '../kit'
import { aiDisclaimerDoc, disclaimer, disclaimerLine } from './ai-shared'

const tools = style({ display: 'flex', alignItems: 'center', gap: 8 })
const toolsEnd = style({ display: 'flex', alignItems: 'center', gap: 8, marginStart: 'auto' })

function Demo({ v }: { v: Partial<Values> }) {
  const [value, setValue] = useState(() => new PromptFieldValue([]))
  const [sent, setSent] = useState('')
  return (
    <div className="sp-wide">
      <PromptField
        value={value}
        onChange={setValue}
        variant={v.variant as PromptFieldProps['variant']}
        size={(v.size ?? 'M') as PromptFieldProps['size']}
        brandColor={String(v.brandColor || '') || undefined}
        isGenerating={v.isGenerating as boolean}
        onStop={() => setSent('Resposta interrompida.')}
        onSubmit={(prompt) => {
          setSent(`Enviado: ${prompt.toString()}`)
          setValue(new PromptFieldValue([]))
        }}
        aiDisclaimer={disclaimer}
      >
        <PromptTokenField placeholder={String(v.placeholder ?? 'Descreva o que você precisa')} pixelLoader={pencil} />
        <PromptFieldToolbar>
          <div className={tools}>
            {v.menu && (
              <InsertMenuButton>
                <AttachFileMenuItem />
                <InsertTextMenuItem id="resumir" text="Resuma em três pontos">
                  <CommentText />
                  <Text>Pedir um resumo</Text>
                </InsertTextMenuItem>
              </InsertMenuButton>
            )}
          </div>
          <div className={toolsEnd}>
            {v.voice && <PromptFieldVoiceButton />}
            <PromptFieldSubmitButton />
          </div>
        </PromptFieldToolbar>
      </PromptField>
      <p role="status">{sent}</p>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('placeholder', 'Texto de exemplo no campo', 'Descreva o que você precisa', { prop: 'placeholder' }),
    choice('variant', 'Destaque', 'balanced', [['subtle', 'Discreto'], ['balanced', 'Equilibrado'], ['prominent', 'Forte']]),
    choice('size', 'Tamanho', 'M', [['S', 'P'], ['M', 'M']]),
    choice('brandColor', 'Cor da marca', '', [['', 'Padrão'], ['#0f766e', 'Verde'], ['#b45309', 'Âmbar']], { hint: 'Tinge o brilho do campo.' }),
    bool('menu', 'Menu de inserir', true, { prop: false }),
    bool('voice', 'Ditado por voz', false, { prop: false, hint: 'Usa o reconhecimento de voz do navegador, que em alguns manda o áudio para um serviço externo.' }),
    bool('isGenerating', 'Gerando resposta', false, { hint: 'O botão de enviar vira o de parar.' }),
  ],
  Preview: ({ values }) => <Demo v={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          PromptField é o <b>campo de pedido a um assistente</b>: texto, anexos, comandos e o botão de enviar ou parar. Para um texto comum de formulário, use{' '}
          <b>TextArea</b>.
        </>
      }
      sections={[
        {
          title: 'Texto de exemplo no campo',
          good: { caption: 'Sugira um pedido possível neste produto.', node: <span>“Pergunte sobre as vendas”</span> },
          bad: { caption: 'Instrução genérica, que some quando se começa a digitar.', node: <span>“Digite aqui…”</span> },
        },
        {
          title: 'Aviso de uso de IA',
          good: { caption: 'Escreva o aviso do seu produto, com o link para os seus termos.', node: <span>aiDisclaimer={'{…}'}</span> },
          bad: { caption: 'O aviso padrão aponta para as diretrizes da Adobe, que não valem para o seu serviço.', node: <span>sem aiDisclaimer</span> },
        },
      ]}
      tips={[
        'Limpe o valor depois do envio e deixe o botão de parar sempre à mão enquanto gera.',
        'O item AttachFileMenuItem vem em inglês (“Attach a file”) e não aceita outro texto nesta versão do pacote.',
        'O pacote @react-spectrum/ai ainda está na versão 0.x: a API pode mudar entre versões.',
      ]}
    />
  ),
  code: (v) =>
    example({
      ai: [
        ...(v.menu ? ['AttachFileMenuItem', 'InsertMenuButton', 'InsertTextMenuItem'] : []),
        'PromptField',
        'PromptFieldSubmitButton',
        'PromptFieldToolbar',
        'PromptFieldValue',
        ...(v.voice ? ['PromptFieldVoiceButton'] : []),
        'PromptTokenField',
      ],
      imports: v.menu ? ['Text'] : [],
      icons: [!!v.menu && 'CommentText'],
      extraImports: [useStateImport],
      setup: [line('let [value, setValue] = useState(() => new PromptFieldValue([]))')],
      body: jsx(
        'PromptField',
        [
          line('value={value}'),
          line('onChange={setValue}'),
          str('variant', v.variant, 'balanced'),
          str('size', v.size, 'M'),
          str('brandColor', v.brandColor, ''),
          flag('isGenerating', v.isGenerating),
          line('onSubmit={(prompt) => console.log(prompt.toString())}'),
          line(disclaimerLine),
        ],
        [
          ...jsx('PromptTokenField', [str('placeholder', v.placeholder, '')]),
          ...jsx(
            'PromptFieldToolbar',
            [],
            [
              ...(v.menu
                ? [
                    line('<InsertMenuButton>', 'menu'),
                    line('  <AttachFileMenuItem />', 'menu'),
                    line('  <InsertTextMenuItem id="resumir" text="Resuma em três pontos">', 'menu'),
                    line('    <CommentText />', 'menu'),
                    line('    <Text>Pedir um resumo</Text>', 'menu'),
                    line('  </InsertTextMenuItem>', 'menu'),
                    line('</InsertMenuButton>', 'menu'),
                  ]
                : []),
              ...(v.voice ? [line('<PromptFieldVoiceButton />', 'voice')] : []),
              line('<PromptFieldSubmitButton />'),
            ],
          ),
        ],
      ),
    }),
  props: propTable<PromptFieldProps>()([
    { name: 'value', type: 'PromptFieldValue', default: '—', description: 'Conteúdo controlado: trechos de texto e marcadores.' },
    { name: 'onChange', type: '(value: PromptFieldValue) => void', default: '—', description: 'Muda a cada edição.' },
    { name: 'onSubmit', type: '(prompt, attachments) => void', default: '—', description: 'Envio do pedido.' },
    { name: 'isGenerating', type: 'boolean', default: 'false', description: 'Mostra que há uma resposta em andamento.' },
    { name: 'onStop', type: '() => void', default: '—', description: 'Parar a resposta.' },
    { name: 'variant', type: "'subtle' | 'balanced' | 'prominent'", default: "'balanced'", description: 'Destaque visual do campo.' },
    { name: 'size', type: "'S' | 'M'", default: "'M'", description: 'Tamanho.' },
    { name: 'brandColor', type: 'string', default: '—', description: 'Cor do brilho.' },
    { name: 'attachments', type: 'PromptFieldAttachment[]', default: '—', description: 'Anexos; combine com PromptFieldAttachmentList.' },
    { name: 'acceptedAttachmentTypes', type: 'string[]', default: '—', description: 'Tipos de arquivo aceitos.' },
    aiDisclaimerDoc,
  ]),
}

export default doc
