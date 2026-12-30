import { Button, ToastContainer, ToastQueue } from '@react-spectrum/s2'
import type { ComponentProps } from 'react'
import { jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = ComponentProps<typeof ToastContainer>
type Kind = 'neutral' | 'positive' | 'negative' | 'info'

const show = (v: Values) =>
  ToastQueue[v.kind as Kind](String(v.message), {
    actionLabel: v.action ? 'Desfazer' : undefined,
    shouldCloseOnAction: true,
    timeout: v.timeout ? 5000 : undefined,
  })

const doc: ComponentDoc = {
  controls: [
    txt('message', 'Mensagem', 'Rascunho salvo', { prop: false }),
    choice('kind', 'Tipo', 'positive', [['neutral', 'Neutro'], ['positive', 'Sucesso'], ['negative', 'Erro'], ['info', 'Informação']], { prop: 'ToastQueue' }),
    choice('placement', 'Posição', 'bottom', [['bottom', 'Embaixo'], ['bottom end', 'Canto de baixo'], ['top', 'Em cima'], ['top end', 'Canto de cima']]),
    bool('action', 'Com ação', false, { prop: 'actionLabel' }),
    bool('timeout', 'Some sozinho', true, { prop: 'timeout', hint: 'Mínimo de 5 s; com ação, o aviso não some.' }),
  ],
  Preview: ({ values }) => (
    <>
      <ToastContainer placement={values.placement as Props['placement']} />
      <Button variant="secondary" onPress={() => show(values)}>
        Mostrar aviso
      </Button>
    </>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Toast é um <b>aviso curto e passageiro</b> sobre algo que acabou de acontecer, sem interromper.
        </>
      }
      sections={[
        {
          title: 'Aviso ou diálogo',
          good: { caption: 'Confirmação que dispensa resposta: toast.', node: <span>“Foto enviada”</span> },
          bad: { caption: 'Decisão ou erro que trava o trabalho pede diálogo, não um aviso que some.', node: <span>“Sua sessão vai expirar. Continuar?”</span> },
        },
      ]}
      tips={[
        'Uma ação por aviso, e nunca um botão de fechar repetido: ele já vem.',
        'Evite vários ao mesmo tempo.',
        'O padrão é embaixo, no centro.',
        'O ToastContainer vai uma vez só, na raiz do aplicativo.',
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'ToastContainer', 'ToastQueue'],
      body: [
        line('<>'),
        ...jsx('ToastContainer', [str('placement', v.placement, 'bottom')]).map((l) => ({ ...l, text: `  ${l.text}` })),
        line('  <Button'),
        line('    variant="secondary"'),
        line('    onPress={() =>'),
        { key: 'kind', text: `      ToastQueue.${v.kind}(` },
        { key: 'message', text: `        ${JSON.stringify(String(v.message))},` },
        line('        {'),
        !!v.action && line("          actionLabel: 'Desfazer',", 'action'),
        !!v.action && line('          onAction: () => console.log("desfazer"),', 'action'),
        !!v.action && line('          shouldCloseOnAction: true,', 'action'),
        !!v.timeout && line('          timeout: 5000,', 'timeout'),
        line('        },'),
        line('      )'),
        line('    }'),
        line('  >'),
        line('    Mostrar aviso'),
        line('  </Button>'),
        line('</>'),
      ],
    }),
  props: propTable<Props>()([
    { name: 'placement', type: "'top' | 'bottom' (+ ' start' | ' end')", default: "'bottom'", description: 'Onde os avisos aparecem (ToastContainer).' },
    { name: 'aria-label', type: 'string', default: '—', description: 'Nome da região de avisos.' },
    { name: 'ToastQueue.neutral / positive / negative / info', type: '(message, options) => close', default: '—', description: 'Coloca um aviso na fila; devolve a função que o fecha.' },
    { name: 'options.actionLabel', type: 'string', default: '—', description: 'Texto do botão.' },
    { name: 'options.onAction', type: '() => void', default: '—', description: 'Chamado pelo botão.' },
    { name: 'options.timeout', type: 'number', default: '—', description: 'Milissegundos até sumir; mínimo 5000.' },
  ] as never),
}

export default doc
