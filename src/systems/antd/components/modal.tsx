import { App, Button, Modal, type ModalProps } from 'antd'
import { useState } from 'react'
import { flag, jsx, line, num, propTable, str } from '../../code'
import { bool, choice, range, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lines } from '../kit'

function Demo({ values: v }: { values: Values }) {
  const [open, setOpen] = useState(false)
  const { modal } = App.useApp()
  const close = () => setOpen(false)
  const ask = () =>
    modal.confirm({
      title: String(v.title),
      content: 'Esta ação não pode ser desfeita.',
      okText: String(v.okText),
      cancelText: 'Cancelar',
      okButtonProps: { danger: v.danger as boolean },
      centered: v.centered as boolean,
    })
  if (v.mode === 'confirm') return <Button onClick={ask}>Pedir confirmação</Button>
  return (
    <>
      <Button type="primary" onClick={() => setOpen(true)}>
        Abrir diálogo
      </Button>
      <Modal
        title={String(v.title)}
        open={open}
        onOk={close}
        onCancel={close}
        okText={String(v.okText)}
        cancelText="Cancelar"
        okButtonProps={{ danger: v.danger as boolean }}
        width={Number(v.width)}
        centered={v.centered as boolean}
        confirmLoading={v.confirmLoading as boolean}
        loading={v.loading as boolean}
        closable={v.closable as boolean}
        mask={{ closable: v.maskClosable as boolean }}
        footer={v.footer ? undefined : null}
      >
        Revise os itens antes de continuar.
      </Modal>
    </>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('mode', 'Forma', 'component', [['component', 'Componente'], ['confirm', 'modal.confirm', 'Pergunta pronta, chamada por função.']], { prop: 'modal' }),
    txt('title', 'Título', 'Excluir o pedido 2026-014?'),
    txt('okText', 'Botão principal', 'Excluir pedido'),
    bool('danger', 'Ação perigosa', true, { prop: 'okButtonProps' }),
    bool('centered', 'Centralizado'),
    range('width', 'Largura (px)', 420, [320, 640, 20]),
    bool('footer', 'Rodapé', true),
    bool('closable', 'Botão de fechar', true),
    bool('maskClosable', 'Fechar clicando fora', true, { prop: 'mask.closable' }),
    bool('confirmLoading', 'Botão processando'),
    bool('loading', 'Conteúdo carregando'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Diálogo que <b>interrompe</b> para pedir uma decisão ou um dado, sem trocar de página.</>}
      sections={[
        {
          title: 'Botões que dizem o que fazem',
          good: { caption: 'O verbo da ação.', node: <p>"Excluir pedido" · "Cancelar"</p> },
          bad: { caption: 'Obriga a reler a pergunta.', node: <p>"Sim" · "Não"</p> },
        },
      ]}
      tips={['Use App.useApp() para modal.confirm: o diálogo herda tema e idioma.', 'Para confirmar algo pequeno ao lado do botão, Popconfirm.', 'Não empilhe diálogos.']}
    />
  ),
  code: (v) => {
    if (v.mode === 'confirm') {
      return example({
        imports: ['App', 'Button'],
        setup: [
          line('// dentro de um <App>'),
          line('const { modal } = App.useApp()', 'mode'),
          line('const ask = () =>'),
          line('  modal.confirm({'),
          line(`    title: ${JSON.stringify(String(v.title))},`, 'title'),
          line(`    okText: ${JSON.stringify(String(v.okText))},`, 'okText'),
          line("    cancelText: 'Cancelar',"),
          ...(v.danger ? [line('    okButtonProps: { danger: true },', 'danger')] : []),
          ...(v.centered ? [line('    centered: true,', 'centered')] : []),
          ...lines('  })', ''),
        ],
        body: lines('<Button onClick={ask}>Excluir</Button>'),
      })
    }
    return example({
      imports: ['Button', 'Modal'],
      extraImports: [line("import { useState } from 'react'")],
      setup: lines('const [open, setOpen] = useState(false)', ''),
      body: [
        line('<>'),
        line('  <Button onClick={() => setOpen(true)}>Abrir diálogo</Button>'),
        ...jsx(
          'Modal',
          [
            str('title', v.title, ''),
            line('open={open}'),
            line('onOk={() => setOpen(false)}'),
            line('onCancel={() => setOpen(false)}'),
            str('okText', v.okText, ''),
            line('cancelText="Cancelar"'),
            !!v.danger && { key: 'danger', text: 'okButtonProps={{ danger: true }}' },
            num('width', v.width, 520),
            flag('centered', v.centered),
            !v.footer && { key: 'footer', text: 'footer={null}' },
            !v.closable && { key: 'closable', text: 'closable={false}' },
            !v.maskClosable && { key: 'maskClosable', text: 'mask={{ closable: false }}' },
            flag('confirmLoading', v.confirmLoading),
            flag('loading', v.loading),
          ],
          lines('Revise os itens antes de continuar.'),
        ).map((l) => ({ ...l, text: `  ${l.text}` })),
        line('</>'),
      ],
    })
  },
  props: propTable<ModalProps>()([
    { name: 'open', type: 'boolean', default: 'false', description: 'Aberto.' },
    { name: 'title', type: 'ReactNode', default: '—', description: 'Título.' },
    { name: 'onOk', type: '(e) => void', default: '—', description: 'Botão principal.' },
    { name: 'onCancel', type: '(e) => void', default: '—', description: 'Cancelar, fechar, Esc ou fundo.' },
    { name: 'okText', type: 'ReactNode', default: "'OK'", description: 'Texto do principal.' },
    { name: 'cancelText', type: 'ReactNode', default: "'Cancel'", description: 'Texto do cancelar (o idioma traduz).' },
    { name: 'footer', type: 'ReactNode | função | null', default: 'OK e Cancelar', description: 'Rodapé.' },
    { name: 'width', type: 'number | string | cortes', default: '520', description: 'Largura.' },
    { name: 'centered', type: 'boolean', default: 'false', description: 'No meio da altura.' },
    { name: 'confirmLoading', type: 'boolean', default: 'false', description: 'Principal girando.' },
    { name: 'mask', type: 'boolean | { enabled, blur, closable }', default: 'true', description: 'Fundo.' },
    { name: 'destroyOnHidden', type: 'boolean', default: 'false', description: 'Descarta o conteúdo ao fechar.' },
  ]),
}

export default doc
