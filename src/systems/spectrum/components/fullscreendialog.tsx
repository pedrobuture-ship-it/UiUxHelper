import { Button, ButtonGroup, Content, DialogTrigger, FullscreenDialog, type FullscreenDialogProps, Heading, TextField } from '@react-spectrum/s2'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

function Demo({ v }: { v: Partial<Values> }) {
  return (
    <DialogTrigger>
      <Button variant="secondary">Novo projeto</Button>
      <FullscreenDialog variant={(v.variant ?? 'fullscreen') as FullscreenDialogProps['variant']} isKeyboardDismissDisabled={v.isKeyboardDismissDisabled as boolean}>
        {({ close }) => (
          <>
            <Heading slot="title">Novo projeto</Heading>
            <ButtonGroup>
              <Button variant="secondary" onPress={close}>
                Cancelar
              </Button>
              <Button variant="accent" onPress={close}>
                Criar
              </Button>
            </ButtonGroup>
            <Content>
              <TextField label="Nome do projeto" />
            </Content>
          </>
        )}
      </FullscreenDialog>
    </DialogTrigger>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('variant', 'Variante', 'fullscreen', [['fullscreen', 'Tela quase toda'], ['fullscreenTakeover', 'Tela inteira', 'Para fluxos que pedem toda a atenção.']]),
    bool('isKeyboardDismissDisabled', 'Ignorar Esc'),
  ],
  Preview: ({ values }) => <Demo v={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          FullscreenDialog toma a tela para uma <b>tarefa longa ou com muito conteúdo</b>, sem perder o lugar de onde se veio.
        </>
      }
      sections={[
        {
          title: 'Tamanho da tarefa',
          good: { caption: 'Criar um projeto com várias etapas cabe em tela cheia.', node: <Demo v={{}} /> },
          bad: { caption: 'Uma pergunta de sim ou não não precisa da tela inteira.', node: <span>“Excluir a foto?” em tela cheia</span> },
        },
      ]}
      tips={['O título nomeia a ação, com as mesmas palavras do botão principal.', 'Os botões ficam no topo, junto do título.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'ButtonGroup', 'Content', 'DialogTrigger', 'FullscreenDialog', 'Heading', 'TextField'],
      body: jsx(
        'DialogTrigger',
        [],
        [
          line('<Button variant="secondary">Novo projeto</Button>'),
          ...jsx('FullscreenDialog', [str('variant', v.variant, 'fullscreen'), flag('isKeyboardDismissDisabled', v.isKeyboardDismissDisabled)], [
            line('{({ close }) => ('),
            line('  <>'),
            line('    <Heading slot="title">Novo projeto</Heading>'),
            line('    <ButtonGroup>'),
            line('      <Button variant="secondary" onPress={close}>Cancelar</Button>'),
            line('      <Button variant="accent" onPress={close}>Criar</Button>'),
            line('    </ButtonGroup>'),
            line('    <Content>'),
            line('      <TextField label="Nome do projeto" />'),
            line('    </Content>'),
            line('  </>'),
            line(')}'),
          ]),
        ],
      ),
    }),
  props: propTable<FullscreenDialogProps>()([
    { name: 'variant', type: "'fullscreen' | 'fullscreenTakeover'", default: "'fullscreen'", description: 'Com margem ou tela inteira.' },
    { name: 'isKeyboardDismissDisabled', type: 'boolean', default: 'false', description: 'Não fecha com Esc.' },
    { name: 'children', type: 'ReactNode | ({ close }) => ReactNode', default: '—', description: 'Heading, ButtonGroup e Content.' },
  ]),
}

export default doc
