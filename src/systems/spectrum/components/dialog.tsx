import { Button, ButtonGroup, Content, Dialog, type DialogProps, DialogTrigger, Heading } from '@react-spectrum/s2'
import { flag, jsx, line, propTable, str, text } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

function Demo({ v }: { v: Partial<Values> }) {
  return (
    <DialogTrigger>
      <Button variant="secondary">Abrir diálogo</Button>
      <Dialog size={(v.size ?? 'M') as DialogProps['size']} isDismissible={v.isDismissible as boolean} isKeyboardDismissDisabled={v.isKeyboardDismissDisabled as boolean}>
        {({ close }) => (
          <>
            <Heading slot="title">{String(v.title ?? 'Publicar o álbum')}</Heading>
            <Content>{String(v.content ?? 'Quem tiver o link poderá ver as 24 fotos.')}</Content>
            {v.isDismissible ? null : (
              <ButtonGroup>
                <Button variant="secondary" onPress={close}>
                  Cancelar
                </Button>
                <Button variant="accent" onPress={close}>
                  Publicar
                </Button>
              </ButtonGroup>
            )}
          </>
        )}
      </Dialog>
    </DialogTrigger>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Título', 'Publicar o álbum', { prop: false }),
    txt('content', 'Texto', 'Quem tiver o link poderá ver as 24 fotos.', { prop: false }),
    choice('size', 'Largura', 'M', [['S', 'P'], ['M', 'M'], ['L', 'G'], ['XL', 'GG']]),
    bool('isDismissible', 'Dispensável', false, { hint: 'Ganha o X e fecha ao clicar fora; fica sem botões.' }),
    bool('isKeyboardDismissDisabled', 'Ignorar Esc'),
  ],
  Preview: ({ values }) => <Demo v={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Dialog abre uma <b>janela por cima da tela</b> para uma tarefa curta ou uma informação. Para confirmar algo arriscado, use <b>AlertDialog</b>.
        </>
      }
      sections={[
        {
          title: 'Título e botão combinam',
          good: { caption: 'O título diz a ação; o botão repete o verbo.', node: <span>“Excluir conversa” → botão “Excluir”</span> },
          bad: { caption: 'Sim e Não obrigam a reler a pergunta.', node: <span>“Tem certeza?” → botões “Sim” e “Não”</span> },
        },
        {
          title: 'Dispensável ou não',
          good: { caption: 'Informação opcional: X e clique fora, sem botões.', node: <Demo v={{ isDismissible: true, title: 'Novidades', content: 'Agora dá para ordenar os álbuns.' }} /> },
          bad: { caption: 'Uma decisão que se fecha sem querer: ofereça botões e não a torne dispensável.', node: <Demo v={{ isDismissible: true, title: 'Excluir tudo?', content: 'Decida.' }} /> },
        },
      ]}
      tips={['No máximo três botões, do menos para o mais importante.', 'Texto longo quebra linha; se virar uma página, use uma página.']}
    />
  ),
  code: (v) =>
    example({
      imports: [...(v.isDismissible ? [] : ['Button', 'ButtonGroup']), 'Button', 'Content', 'Dialog', 'DialogTrigger', 'Heading'].filter((x, i, a) => a.indexOf(x) === i),
      body: jsx(
        'DialogTrigger',
        [],
        [
          line('<Button variant="secondary">Abrir diálogo</Button>'),
          ...jsx(
            'Dialog',
            [str('size', v.size, 'M'), flag('isDismissible', v.isDismissible), flag('isKeyboardDismissDisabled', v.isKeyboardDismissDisabled)],
            v.isDismissible
              ? [...jsx('Heading', [line('slot="title"')], [text('title', v.title)]), ...jsx('Content', [], [text('content', v.content)])]
              : [
                  line('{({ close }) => ('),
                  line('  <>'),
                  ...jsx('Heading', [line('slot="title"')], [text('title', v.title)]).map((l) => ({ ...l, text: `    ${l.text}` })),
                  ...jsx('Content', [], [text('content', v.content)]).map((l) => ({ ...l, text: `    ${l.text}` })),
                  line('    <ButtonGroup>', 'isDismissible'),
                  line('      <Button variant="secondary" onPress={close}>Cancelar</Button>', 'isDismissible'),
                  line('      <Button variant="accent" onPress={close}>Publicar</Button>', 'isDismissible'),
                  line('    </ButtonGroup>', 'isDismissible'),
                  line('  </>'),
                  line(')}'),
                ],
          ),
        ],
      ),
    }),
  props: propTable<DialogProps>()([
    { name: 'size', type: "'S' | 'M' | 'L' | 'XL'", default: "'M'", description: 'Largura.' },
    { name: 'isDismissible', type: 'boolean', default: 'false', description: 'X e fechamento por clique fora.' },
    { name: 'isKeyboardDismissDisabled', type: 'boolean', default: 'false', description: 'Não fecha com Esc.' },
    { name: 'role', type: "'dialog' | 'alertdialog'", default: "'dialog'", description: 'Papel para leitores de tela.' },
    { name: 'children', type: 'ReactNode | ({ close }) => ReactNode', default: '—', description: 'Heading, Content, Footer e ButtonGroup.' },
  ]),
}

export default doc
