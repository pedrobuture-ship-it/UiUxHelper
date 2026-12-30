import {
  Button,
  Dialog,
  DialogActions,
  DialogBody,
  DialogContent,
  DialogSurface,
  DialogTitle,
  DialogTrigger,
  type DialogProps,
} from '@fluentui/react-components'
import { choice, txt } from '../../controls'
import { example, jsx, line, propTable, str, text } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { useWindowMount } from '../useWindowMount'

function Demo({ values }: { values: Values }) {
  const mount = useWindowMount()
  return (
    <Dialog modalType={values.modalType as DialogProps['modalType']}>
      <DialogTrigger disableButtonEnhancement>
        <Button>Excluir orçamento</Button>
      </DialogTrigger>
      <DialogSurface mountNode={mount}>
        <DialogBody>
          <DialogTitle>{String(values.title)}</DialogTitle>
          <DialogContent>{String(values.body)}</DialogContent>
          <DialogActions>
            <DialogTrigger disableButtonEnhancement>
              <Button appearance="primary">{String(values.confirm)}</Button>
            </DialogTrigger>
            <DialogTrigger disableButtonEnhancement>
              <Button>Cancelar</Button>
            </DialogTrigger>
          </DialogActions>
        </DialogBody>
      </DialogSurface>
    </Dialog>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('modalType', 'Tipo', 'modal', [
      ['modal', 'Modal', 'Bloqueia o resto; fecha ao clicar fora ou com Esc.'],
      ['non-modal', 'Não modal', 'O resto continua utilizável.'],
      ['alert', 'Alerta', 'Exige uma resposta: clicar fora não fecha.'],
    ], { hint: 'Abra pelo botão do resultado.' }),
    txt('title', 'Título', 'Excluir este orçamento?', { prop: false, hint: 'Diga o que será decidido. Evite "Erro" ou "Atenção".' }),
    txt('body', 'Texto', 'Essa ação não pode ser desfeita.', { prop: false }),
    txt('confirm', 'Botão principal', 'Excluir', { prop: false, hint: 'Responde ao título, com o verbo.' }),
  ],

  Preview: ({ values }) => <Demo values={values} />,

  Usage: () => (
    <Usage
      intro={
        <>
          Para <b>pedir uma decisão ou confirmação</b> que não pode esperar. Para avisar que algo deu certo, use{' '}
          <b>Toast</b>; para informação opcional, <b>Popover</b>.
        </>
      }
      sections={[
        {
          title: 'Botões',
          good: { caption: 'Os botões respondem à pergunta.', node: <div className="row"><Button appearance="primary">Excluir</Button><Button>Cancelar</Button></div> },
          bad: { caption: 'É preciso reler o título para saber o que "Sim" faz.', node: <div className="row"><Button appearance="primary">Sim</Button><Button>Não</Button></div> },
        },
      ]}
      tips={['Título obrigatório.', 'No máximo três ações no rodapé.', 'Não abra um diálogo a partir de outro.']}
    />
  ),

  code: (v) =>
    example({
      imports: ['Button', 'Dialog', 'DialogActions', 'DialogBody', 'DialogContent', 'DialogSurface', 'DialogTitle', 'DialogTrigger'],
      body: jsx(
        'Dialog',
        [str('modalType', v.modalType, 'modal')],
        [
          line('<DialogTrigger disableButtonEnhancement>'),
          line('  <Button>Excluir orçamento</Button>'),
          line('</DialogTrigger>'),
          line('<DialogSurface>'),
          line('  <DialogBody>'),
          line('    <DialogTitle>'),
          { ...text('title', v.title), text: `      ${text('title', v.title).text}` },
          line('    </DialogTitle>'),
          line('    <DialogContent>'),
          { ...text('body', v.body), text: `      ${text('body', v.body).text}` },
          line('    </DialogContent>'),
          line('    <DialogActions>'),
          line('      <DialogTrigger disableButtonEnhancement>'),
          line('        <Button appearance="primary">'),
          { ...text('confirm', v.confirm), text: `          ${text('confirm', v.confirm).text}` },
          line('        </Button>'),
          line('      </DialogTrigger>'),
          line('      <DialogTrigger disableButtonEnhancement>'),
          line('        <Button>Cancelar</Button>'),
          line('      </DialogTrigger>'),
          line('    </DialogActions>'),
          line('  </DialogBody>'),
          line('</DialogSurface>'),
        ],
      ),
    }),

  props: propTable<DialogProps>()([
    { name: 'modalType', type: "'modal' | 'non-modal' | 'alert'", default: "'modal'", description: 'Como o diálogo bloqueia a página.' },
    { name: 'open', type: 'boolean', default: '—', description: 'Aberto, quando controlado.' },
    { name: 'defaultOpen', type: 'boolean', default: 'false', description: 'Aberto no início.' },
    { name: 'onOpenChange', type: '(ev, data) => void', default: '—', description: 'Chamado ao abrir ou fechar.' },
    { name: 'inertTrapFocus', type: 'boolean', default: 'false', description: 'Prende o foco usando inert.' },
  ]),
}

export default doc
