import { Button, Dialog, DialogPlugin, type DialogProps } from 'tdesign-react'
import { useState } from 'react'
import { flag, jsx, line, propTable, raw, str } from '../../code'
import { bool, choice, select } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { usePortal } from '../context'
import { example, lines } from '../kit'

function Demo({ values: v }: { values: Values }) {
  const [open, setOpen] = useState(false)
  const attach = usePortal()

  // O plugin abre sem componente na árvore; o texto dos botões precisa ir junto.
  const ask = () => {
    const dialog = DialogPlugin.confirm({
      attach,
      header: 'Excluir o projeto?',
      body: 'Os 12 arquivos serão apagados e não dá para desfazer.',
      theme: v.theme as DialogProps['theme'],
      placement: v.placement as DialogProps['placement'],
      confirmBtn: 'Excluir projeto',
      cancelBtn: 'Manter',
      onConfirm: () => dialog.destroy(),
      onClose: () => dialog.destroy(),
    })
  }

  return (
    <>
      <Button onClick={() => (v.plugin ? ask() : setOpen(true))}>Excluir projeto</Button>
      <Dialog
        visible={open}
        header="Excluir o projeto?"
        theme={v.theme as DialogProps['theme']}
        mode={v.mode as DialogProps['mode']}
        placement={v.placement as DialogProps['placement']}
        closeOnOverlayClick={v.overlayClose as boolean}
        closeBtn={v.closeBtn as boolean}
        footer={v.footer as boolean}
        draggable={v.draggable as boolean}
        confirmBtn="Excluir projeto"
        cancelBtn="Manter"
        onConfirm={() => setOpen(false)}
        onClose={() => setOpen(false)}
      >
        Os 12 arquivos serão apagados e não dá para desfazer.
      </Dialog>
    </>
  )
}

const doc: ComponentDoc = {
  controls: [
    select('theme', 'Tipo', 'warning', [['default', 'Neutro'], ['info', 'Informação'], ['warning', 'Alerta'], ['danger', 'Perigo'], ['success', 'Sucesso']], { prop: 'theme' }),
    choice('placement', 'Posição', 'center', [['top', 'Perto do topo'], ['center', 'No centro']], { prop: 'placement' }),
    choice('mode', 'Modo', 'modal', [['modal', 'Modal', 'Trava a página.'], ['modeless', 'Solto', 'A página continua clicável.'], ['full-screen', 'Tela cheia']], { prop: 'mode' }),
    bool('overlayClose', 'Fecha no fundo', true, { prop: 'closeOnOverlayClick' }),
    bool('closeBtn', 'Botão de fechar', true, { prop: 'closeBtn' }),
    bool('footer', 'Rodapé', true, { prop: 'footer' }),
    bool('draggable', 'Arrastar (modo solto)', false, { prop: 'draggable' }),
    bool('plugin', 'Abrir pelo DialogPlugin', false, { prop: false }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Dialog <b>interrompe para mostrar ou pedir algo</b> sem tirar a pessoa da tarefa.</>}
      sections={[
        {
          title: 'Texto com a consequência',
          good: {
            caption: 'Diz o que acontece; os botões repetem a ação.',
            node: <div><b>Excluir o projeto?</b><p>Os arquivos serão apagados.</p><span className="row"><Button theme="danger">Excluir</Button><Button variant="outline" theme="default">Manter</Button></span></div>,
          },
          bad: {
            caption: '"Tem certeza?" com "OK" não informa nada.',
            node: <div><b>Atenção</b><p>Tem certeza?</p><span className="row"><Button>OK</Button><Button variant="outline" theme="default">Cancelar</Button></span></div>,
          },
        },
      ]}
      tips={['Para uma confirmação leve, junto do botão, use Popconfirm.', 'Conteúdo longo ou formulário extenso fica melhor num Drawer ou numa página.']}
    />
  ),
  code: (v) => {
    if (v.plugin) {
      return example({
        imports: ['Button', 'DialogPlugin'],
        setup: lines(
          'const ask = () => {',
          '  const dialog = DialogPlugin.confirm({',
          "    header: 'Excluir o projeto?',",
          "    body: 'Os 12 arquivos serão apagados.',",
          [`    theme: '${v.theme}',`, 'theme'],
          [`    placement: '${v.placement}',`, 'placement'],
          "    confirmBtn: 'Excluir projeto',",
          "    cancelBtn: 'Manter',",
          '    onConfirm: () => dialog.destroy(),',
          '    onClose: () => dialog.destroy(),',
          '  })',
          '}',
        ),
        body: [line('<Button onClick={ask}>Excluir projeto</Button>', 'plugin')],
      })
    }
    return example({
      imports: ['Button', 'Dialog'],
      extraImports: [line("import { useState } from 'react'")],
      setup: lines('const [open, setOpen] = useState(false)'),
      body: [
        line('<>'),
        line('  <Button onClick={() => setOpen(true)}>Excluir projeto</Button>'),
        ...jsx(
          'Dialog',
          [
            line('visible={open}'),
            line('header="Excluir o projeto?"'),
            str('theme', v.theme, 'default'),
            str('mode', v.mode, 'modal'),
            str('placement', v.placement, 'top'),
            raw('overlayClose', !v.overlayClose, 'closeOnOverlayClick={false}'),
            raw('closeBtn', !v.closeBtn, 'closeBtn={false}'),
            raw('footer', !v.footer, 'footer={false}'),
            flag('draggable', v.draggable),
            line('confirmBtn="Excluir projeto"'),
            line('cancelBtn="Manter"'),
            line('onConfirm={() => setOpen(false)}'),
            line('onClose={() => setOpen(false)}'),
          ],
          [line('Os 12 arquivos serão apagados.')],
        ).map((l) => ({ ...l, text: `  ${l.text}` })),
        line('</>'),
      ],
    })
  },
  props: propTable<DialogProps>()([
    { name: 'visible', type: 'boolean', default: '—', description: 'Aberto ou não.' },
    { name: 'header', type: 'TNode', default: 'true', description: 'Título.' },
    { name: 'body', type: 'TNode', default: '—', description: 'Corpo (ou filhos).' },
    { name: 'theme', type: "'default' | 'info' | 'warning' | 'danger' | 'success'", default: "'default'", description: 'Ícone do título.' },
    { name: 'mode', type: "'modal' | 'modeless' | 'normal' | 'full-screen'", default: "'modal'", description: 'Como se sobrepõe.' },
    { name: 'placement', type: "'top' | 'center'", default: "'top'", description: 'Altura na tela.' },
    { name: 'width', type: 'string | number', default: '—', description: 'Largura.' },
    { name: 'confirmBtn', type: 'ButtonProps | TNode | null', default: '—', description: 'Botão principal.' },
    { name: 'cancelBtn', type: 'ButtonProps | TNode | null', default: '—', description: 'Botão de desistir.' },
    { name: 'confirmLoading', type: 'boolean', default: '—', description: 'Espera no botão principal.' },
    { name: 'footer', type: 'TNode', default: 'true', description: 'Rodapé.' },
    { name: 'closeBtn', type: 'TNode', default: 'true', description: 'Botão de fechar.' },
    { name: 'closeOnOverlayClick', type: 'boolean', default: '—', description: 'Clicar fora fecha.' },
    { name: 'closeOnEscKeydown', type: 'boolean', default: '—', description: 'Esc fecha.' },
    { name: 'draggable', type: 'boolean', default: 'false', description: 'Arrastar, no modo solto.' },
    { name: 'onConfirm', type: '(context) => void', default: '—', description: 'Confirmou.' },
    { name: 'onClose', type: '(context) => void', default: '—', description: 'Pediu para fechar.' },
  ]),
}

export default doc
