import { Button } from 'baseui/button'
import { Check } from 'baseui/icon'
import { DURATION, SnackbarElement, SnackbarProvider, useSnackbar, type SnackbarElementProps, type SnackbarProviderProps } from 'baseui/snackbar'
import { line, propTable } from '../../code'
import { bool, choice, select, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, from } from '../kit'

const element = (values: Values): SnackbarElementProps => ({
  message: String(values.message),
  actionMessage: values.action ? 'Desfazer' : undefined,
  actionOnClick: values.action ? () => {} : undefined,
  progress: values.progress as boolean,
  startEnhancer: values.icon ? ({ size }) => <Check size={size} /> : undefined,
})

function Trigger({ values }: { values: Values }) {
  const { enqueue } = useSnackbar()
  return (
    <Button size="compact" kind="secondary" onClick={() => enqueue(element(values), DURATION[values.duration as keyof typeof DURATION])}>
      Mostrar na posição escolhida
    </Button>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('message', 'Texto', 'Viagem excluída'),
    bool('action', 'Ação', true, { prop: 'actionMessage' }),
    bool('icon', 'Ícone', false, { prop: 'startEnhancer' }),
    bool('progress', 'Em andamento'),
    choice('duration', 'Duração', 'short', [['short', '3 s'], ['medium', '5 s'], ['long', '7 s']], { prop: 'enqueue' }),
    select('placement', 'Posição', 'bottom', ['topLeft', 'top', 'topRight', 'bottomLeft', 'bottom', 'bottomRight']),
  ],
  Preview: ({ values }) => (
    <SnackbarProvider key={String(values.placement)} placement={values.placement as SnackbarProviderProps['placement']}>
      <SnackbarElement focus={false} {...element(values)} />
      <div style={{ marginTop: 16 }}>
        <Trigger values={values} />
      </div>
    </SnackbarProvider>
  ),
  Usage: () => <Usage intro="Aviso curto depois de uma ação, com no máximo um botão, como desfazer." tips={['Os avisos entram em fila: um por vez.', 'A ação não pode ser o único jeito de resolver algo.', 'Envolva o aplicativo uma vez com SnackbarProvider.']} />,
  code: (v) => {
    return example({
      from: 'snackbar',
      imports: ['DURATION', 'useSnackbar'],
      extraImports: [from('button', 'Button'), !!v.icon && { key: 'icon', text: "import { Check } from 'baseui/icon'" }],
      setup: [
        { key: 'placement', text: `// no topo do aplicativo: <SnackbarProvider placement="${v.placement}">` },
        line('const { enqueue } = useSnackbar()'),
      ],
      body: [
        line('<Button'),
        line('  onClick={() =>'),
        line('    enqueue('),
        line('      {'),
        { key: 'message', text: `        message: ${JSON.stringify(v.message)},` },
        ...(v.action ? [{ key: 'action', text: "        actionMessage: 'Desfazer'," }, { key: 'action', text: '        actionOnClick: () => {},' }] : []),
        ...(v.icon ? [{ key: 'icon', text: '        startEnhancer: ({ size }) => <Check size={size} />,' }] : []),
        ...(v.progress ? [{ key: 'progress', text: '        progress: true,' }] : []),
        line('      },'),
        { key: 'duration', text: `      DURATION.${v.duration},` },
        line('    )'),
        line('  }'),
        line('>'),
        line('  Excluir'),
        line('</Button>'),
      ],
    })
  },
  props: propTable<SnackbarElementProps>()([
    { name: 'message', type: 'nó', default: 'obrigatório', description: 'Mensagem.' },
    { name: 'actionMessage', type: 'string', default: '—', description: 'Texto do botão.' },
    { name: 'actionOnClick', type: '(evento) => void', default: '—', description: 'Clique no botão.' },
    { name: 'progress', type: 'boolean', default: 'false', description: 'Mostra a espera.' },
    { name: 'startEnhancer', type: 'componente', default: '—', description: 'Ícone no começo.' },
  ]),
}
export default doc
