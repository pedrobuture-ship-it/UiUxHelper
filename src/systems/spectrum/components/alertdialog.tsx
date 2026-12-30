import { AlertDialog, type AlertDialogProps, Button, DialogTrigger } from '@react-spectrum/s2'
import { jsx, line, propTable, str, text } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

function Demo({ v }: { v: Partial<Values> }) {
  return (
    <DialogTrigger>
      <Button variant="secondary">{String(v.trigger ?? 'Excluir álbum')}</Button>
      <AlertDialog
        variant={(v.variant ?? 'destructive') as AlertDialogProps['variant']}
        title={String(v.title ?? 'Excluir o álbum?')}
        primaryActionLabel={String(v.primaryActionLabel ?? 'Excluir')}
        secondaryActionLabel={v.secondary ? 'Arquivar' : undefined}
        cancelLabel="Cancelar"
        size={(v.size ?? 'M') as AlertDialogProps['size']}
      >
        {String(v.content ?? 'As 24 fotos serão apagadas. Não dá para desfazer.')}
      </AlertDialog>
    </DialogTrigger>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('variant', 'Tipo', 'destructive', [
      ['confirmation', 'Confirmação'],
      ['information', 'Informação'],
      ['warning', 'Atenção'],
      ['error', 'Erro'],
      ['destructive', 'Destrutiva'],
    ]),
    txt('title', 'Título', 'Excluir o álbum?'),
    txt('content', 'Texto', 'As 24 fotos serão apagadas. Não dá para desfazer.', { prop: 'children' }),
    txt('primaryActionLabel', 'Ação principal', 'Excluir'),
    bool('secondary', 'Segunda ação', false, { prop: 'secondaryActionLabel' }),
    choice('size', 'Largura', 'M', [['S', 'P'], ['M', 'M'], ['L', 'G']]),
  ],
  Preview: ({ values }) => <Demo v={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          AlertDialog interrompe para uma <b>decisão ou um aviso que precisa ser reconhecido</b> antes de continuar.
        </>
      }
      sections={[
        {
          title: 'Usar pouco',
          good: { caption: 'Apagar sem volta merece a parada.', node: <Demo v={{}} /> },
          bad: {
            caption: 'Interromper para dizer que salvou: é um Toast.',
            node: <Demo v={{ trigger: 'Salvar', variant: 'information', title: 'Salvo', content: 'Tudo certo.', primaryActionLabel: 'OK' }} />,
          },
        },
      ]}
      tips={['Não abra um alerta de dentro de outro.', 'O botão principal repete o verbo do título.', 'A variante destructive pinta a ação principal de vermelho.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['AlertDialog', 'Button', 'DialogTrigger'],
      body: jsx(
        'DialogTrigger',
        [],
        [
          line('<Button variant="secondary">Excluir álbum</Button>'),
          ...jsx(
            'AlertDialog',
            [
              str('variant', v.variant, 'confirmation'),
              str('title', v.title),
              str('primaryActionLabel', v.primaryActionLabel),
              !!v.secondary && line('secondaryActionLabel="Arquivar"', 'secondary'),
              line('cancelLabel="Cancelar"'),
              str('size', v.size, 'M'),
              line('onPrimaryAction={() => console.log("confirmado")}'),
            ],
            [text('content', v.content)],
          ),
        ],
      ),
    }),
  props: propTable<AlertDialogProps>()([
    { name: 'title', type: 'string', default: '—', description: 'Título.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Texto.' },
    { name: 'variant', type: "'confirmation' | 'information' | 'warning' | 'error' | 'destructive'", default: "'confirmation'", description: 'Tipo do alerta.' },
    { name: 'primaryActionLabel', type: 'string', default: '—', description: 'Texto da ação principal.' },
    { name: 'secondaryActionLabel', type: 'string', default: '—', description: 'Texto da segunda ação.' },
    { name: 'cancelLabel', type: 'string', default: '—', description: 'Texto do cancelar.' },
    { name: 'onPrimaryAction', type: '() => void', default: '—', description: 'Ação principal.' },
    { name: 'onCancel', type: '() => void', default: '—', description: 'Cancelamento.' },
    { name: 'autoFocusButton', type: "'cancel' | 'primary' | 'secondary'", default: '—', description: 'Botão que recebe o foco.' },
    { name: 'isPrimaryActionDisabled', type: 'boolean', default: 'false', description: 'Desativa a ação principal.' },
    { name: 'size', type: "'S' | 'M' | 'L'", default: "'M'", description: 'Largura.' },
  ]),
}

export default doc
