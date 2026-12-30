import {
  Button,
  Link,
  Toast,
  Toaster,
  ToastFooter,
  ToastTitle,
  ToastTrigger,
  useToastController,
  type ToasterProps,
  type ToastIntent,
} from '@fluentui/react-components'
import { useId } from 'react'
import { bool, choice, select, txt } from '../../controls'
import { example, jsx, line, propTable, str } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { useWindowMount } from '../useWindowMount'

function Demo({ values }: { values: Values }) {
  const mount = useWindowMount()
  const id = useId()
  const { dispatchToast } = useToastController(id)

  const show = () =>
    dispatchToast(
      <Toast>
        <ToastTitle
          action={
            <ToastTrigger>
              <Link>Fechar</Link>
            </ToastTrigger>
          }
        >
          {String(values.title)}
        </ToastTitle>
        {values.footer && (
          <ToastFooter>
            <Link>Ver arquivo</Link>
          </ToastFooter>
        )}
      </Toast>,
      { intent: values.intent as ToastIntent, timeout: Number(values.timeout) },
    )

  return (
    <>
      <Button onClick={show}>Mostrar aviso</Button>
      <Toaster toasterId={id} mountNode={mount} position={values.position as ToasterProps['position']} />
    </>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('intent', 'Intenção', 'success', [
      ['info', 'Info', 'Informação neutra.'],
      ['success', 'Sucesso', 'Ação concluída.'],
      ['warning', 'Aviso', 'Merece atenção.'],
      ['error', 'Erro', 'Falhou.'],
    ]),
    txt('title', 'Título', 'Arquivo salvo', { prop: false, hint: 'Curto: o que aconteceu.' }),
    select('position', 'Posição', 'bottom-end', [['bottom-end', 'Embaixo, no fim'], ['bottom-start', 'Embaixo, no começo'], ['bottom', 'Embaixo, no meio'], ['top-end', 'Em cima, no fim'], ['top', 'Em cima, no meio']]),
    choice('timeout', 'Duração', '7000', [['3000', '3s'], ['7000', '7s', 'Bom padrão para avisos sem ação.'], ['-1', 'Fica', 'Só sai quando fechado.']]),
    bool('footer', 'Rodapé com link', true, { prop: false }),
  ],

  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Um aviso <b>temporário sobre o resultado de uma ação</b> ou um acontecimento. Se for crítico, use{' '}
          <b>Dialog</b> ou <b>MessageBar</b>: um toast passa despercebido.
        </>
      }
      tips={[
        'No máximo quatro na tela.',
        'Sem ação, cerca de 7 segundos; com ação importante, não suma sozinho.',
        'Embaixo ou em cima, no canto direito.',
      ]}
    />
  ),

  code: (v) =>
    example({
      imports: ['Button', 'Toast', 'Toaster', 'ToastTitle', 'useId', 'useToastController'],
      setup: [
        line("const toasterId = useId('toaster')"),
        line('const { dispatchToast } = useToastController(toasterId)'),
        line('const show = () =>'),
        line('  dispatchToast('),
        line('    <Toast>'),
        line(`      <ToastTitle>{${JSON.stringify(v.title)}}</ToastTitle>`, 'title'),
        line('    </Toast>,'),
        { key: 'intent', text: `    { intent: '${v.intent}', timeout: ${v.timeout} },` },
        line('  )'),
        line(''),
      ],
      body: [
        line('<>'),
        line('  <Button onClick={show}>Mostrar aviso</Button>'),
        ...jsx('Toaster', [{ text: 'toasterId={toasterId}' }, str('position', v.position, 'bottom-end')]).map((l) => ({ ...l, text: `  ${l.text}` })),
        line('</>'),
      ],
    }),

  props: propTable<ToasterProps>()([
    { name: 'position', type: "'top' | 'top-start' | 'top-end' | 'bottom' | …", default: "'bottom-end'", description: 'Canto dos avisos (Toaster).' },
    { name: 'timeout', type: 'number', default: '3000', description: 'Duração em ms; negativo não some.' },
    { name: 'limit', type: 'number', default: '—', description: 'Máximo visível; o resto espera.' },
    { name: 'pauseOnHover', type: 'boolean', default: 'false', description: 'Pausa o tempo com o mouse em cima.' },
    { name: 'pauseOnWindowBlur', type: 'boolean', default: 'false', description: 'Pausa ao sair da janela do navegador.' },
    { name: 'toasterId', type: 'string', default: '—', description: 'Liga o Toaster ao useToastController.' },
  ]),
}

export default doc
