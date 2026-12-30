import { useState } from 'react'
import { Button } from 'baseui/button'
import { Dialog, type DialogProps } from 'baseui/dialog'
import { line, propTable } from '../../code'
import { bool, select, txt } from '../../controls'
import { landscape } from '../../media'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, from, state, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <>
      <Button onClick={() => setOpen(true)}>Abrir diálogo</Button>
      <Dialog
        isOpen={open}
        heading={String(values.heading)}
        onDismiss={close}
        showDismissButton={values.showDismissButton as boolean}
        hasOverlay={values.hasOverlay as boolean}
        size={values.size as DialogProps['size']}
        placement={values.placement as DialogProps['placement']}
        artwork={values.artwork ? <img src={landscape} alt="" style={{ display: 'block', width: '100%' }} /> : undefined}
        buttonDock={{ primaryAction: <Button onClick={close}>Ativar</Button>, dismissiveAction: <Button kind="tertiary" onClick={close}>Agora não</Button> }}
      >
        Avisamos quando o motorista chegar.
      </Dialog>
    </>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('heading', 'Título', 'Ativar notificações?'),
    select('size', 'Tamanho', 'xSmall', ['xSmall', 'small', 'medium', 'large']),
    select('placement', 'Posição', 'center', ['center', 'topLeft', 'topCenter', 'topRight', 'bottomLeft', 'bottomCenter', 'bottomRight']),
    bool('artwork', 'Imagem'),
    bool('hasOverlay', 'Escurecer o fundo', true),
    bool('showDismissButton', 'Botão de fechar', true),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro="Versão mais nova e mais pronta do Modal: já traz o título, o espaço da imagem e as ações num Button dock."
      tips={['Sem escurecer o fundo, o resto da tela continua utilizável.', 'Fora do centro, serve para mensagens que não bloqueiam a tarefa.', 'Se precisar montar cada parte, use o Modal.']}
    />
  ),
  code: (v) =>
    example({
      from: 'dialog',
      imports: ['Dialog'],
      extraImports: [from('button', 'Button'), useStateImport],
      setup: [state('open', 'true')],
      body: [
        line('<Dialog'),
        line('  isOpen={open}'),
        line('  onDismiss={() => setOpen(false)}'),
        { key: 'heading', text: `  heading={${JSON.stringify(v.heading)}}` },
        ...[
          v.size !== 'xSmall' && { key: 'size', text: `  size="${v.size}"` },
          v.placement !== 'center' && { key: 'placement', text: `  placement="${v.placement}"` },
          !!v.artwork && { key: 'artwork', text: '  artwork={<img src="/capa.jpg" alt="" />}' },
          !v.hasOverlay && { key: 'hasOverlay', text: '  hasOverlay={false}' },
          !v.showDismissButton && { key: 'showDismissButton', text: '  showDismissButton={false}' },
        ].filter((l) => !!l),
        line('  buttonDock={{ primaryAction: <Button onClick={() => setOpen(false)}>Ativar</Button> }}'),
        line('>'),
        line('  Avisamos quando o motorista chegar.'),
        line('</Dialog>'),
      ],
    }),
  props: propTable<DialogProps>()([
    { name: 'isOpen', type: 'boolean', default: 'obrigatório', description: 'Aberto.' },
    { name: 'heading', type: 'string', default: 'obrigatório', description: 'Título.' },
    { name: 'onDismiss', type: '() => void', default: '—', description: 'Pedido para fechar.' },
    { name: 'buttonDock', type: 'ButtonDockProps', default: '—', description: 'As ações.' },
    { name: 'artwork', type: 'elemento ou componente', default: '—', description: 'Imagem no alto.' },
    { name: 'size', type: 'SIZE', default: "'xSmall'", description: 'Largura.' },
    { name: 'placement', type: 'PLACEMENT', default: "'center'", description: 'Lugar na tela.' },
    { name: 'hasOverlay', type: 'boolean', default: 'true', description: 'Escurece o fundo.' },
    { name: 'showDismissButton', type: 'boolean', default: 'true', description: 'Botão de fechar.' },
  ]),
}
export default doc
