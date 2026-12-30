import { Button, CustomDialog, type CustomDialogProps, DialogTrigger, Heading, Image } from '@react-spectrum/s2'
import { style } from '@react-spectrum/s2/style' with { type: 'macro' }
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { art } from '../demo'
import { example } from '../kit'

const layout = style({ display: 'flex', flexDirection: 'column', gap: 16 })

function Demo({ v }: { v: Partial<Values> }) {
  return (
    <DialogTrigger>
      <Button variant="secondary">Ver a capa</Button>
      <CustomDialog size={(v.size ?? 'M') as CustomDialogProps['size']} padding={(v.padding ?? 'default') as CustomDialogProps['padding']} isDismissible={v.isDismissible as boolean}>
        {({ close }) => (
          <div className={layout}>
            <Heading slot="title" styles={style({ font: 'title-lg', marginY: 0 })}>
              Capa do álbum
            </Heading>
            <Image src={art(0)} alt="Morro e sol" styles={style({ width: 'full', height: 180, objectFit: 'cover', borderRadius: 'default' })} />
            <Button variant="primary" onPress={close}>
              Fechar
            </Button>
          </div>
        )}
      </CustomDialog>
    </DialogTrigger>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('size', 'Largura', 'M', [['S', 'P'], ['M', 'M'], ['L', 'G'], ['fullscreen', 'Tela cheia']]),
    choice('padding', 'Margem interna', 'default', [['default', 'Padrão'], ['none', 'Nenhuma', 'O conteúdo vai até a borda.']]),
    bool('isDismissible', 'Dispensável'),
  ],
  Preview: ({ values }) => <Demo v={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          CustomDialog é a <b>janela em branco</b>: o conteúdo e a disposição são seus. Use só quando o Dialog não servir.
        </>
      }
      sections={[
        {
          title: 'Quando fugir do padrão',
          good: { caption: 'Uma visualização de imagem, que o diálogo comum não acomoda.', node: <Demo v={{ isDismissible: true }} /> },
          bad: { caption: 'Para título, texto e dois botões, use Dialog ou AlertDialog, já padronizados.', node: <span>Uma confirmação remontada à mão</span> },
        },
      ]}
      tips={['Mantenha um título com slot="title": ele nomeia a janela.', 'Ofereça sempre um jeito visível de fechar.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'CustomDialog', 'DialogTrigger', 'Heading'],
      body: jsx(
        'DialogTrigger',
        [],
        [
          line('<Button variant="secondary">Ver a capa</Button>'),
          ...jsx('CustomDialog', [str('size', v.size, 'M'), str('padding', v.padding, 'default'), flag('isDismissible', v.isDismissible)], [
            line('{({ close }) => ('),
            line("  <div className={style({ display: 'flex', flexDirection: 'column', gap: 16 })}>"),
            line('    <Heading slot="title">Capa do álbum</Heading>'),
            line('    {/* seu conteúdo */}'),
            line('    <Button variant="primary" onPress={close}>Fechar</Button>'),
            line('  </div>'),
            line(')}'),
          ]),
        ],
      ),
    }),
  props: propTable<CustomDialogProps>()([
    { name: 'size', type: "'S' | 'M' | 'L' | 'fullscreen' | 'fullscreenTakeover'", default: "'M'", description: 'Largura ou tela cheia.' },
    { name: 'padding', type: "'default' | 'none'", default: "'default'", description: 'Margem interna.' },
    { name: 'isDismissible', type: 'boolean', default: 'false', description: 'Fecha ao clicar fora.' },
    { name: 'isKeyboardDismissDisabled', type: 'boolean', default: 'false', description: 'Não fecha com Esc.' },
    { name: 'children', type: 'ReactNode | ({ close }) => ReactNode', default: '—', description: 'Conteúdo livre.' },
  ]),
}

export default doc
