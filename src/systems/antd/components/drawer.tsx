import { Button, Drawer, Space, type DrawerProps } from 'antd'
import { useState } from 'react'
import { flag, jsx, line, num, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lines } from '../kit'

function Demo({ values: v }: { values: Values }) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <>
      <Button type="primary" onClick={() => setOpen(true)}>
        Abrir painel
      </Button>
      <Drawer
        title={String(v.title)}
        open={open}
        onClose={close}
        placement={v.placement as DrawerProps['placement']}
        size={v.size === 'default' || v.size === 'large' ? v.size : Number(v.size)}
        closable={v.closable as boolean}
        mask={v.mask === 'none' ? false : v.mask === 'blur' ? { blur: true } : true}
        loading={v.loading as boolean}
        resizable={v.resizable as boolean}
        extra={v.extra ? <Button onClick={close}>Ajuda</Button> : undefined}
        footer={
          v.footer ? (
            <Space>
              <Button type="primary" onClick={close}>Salvar</Button>
              <Button onClick={close}>Cancelar</Button>
            </Space>
          ) : undefined
        }
      >
        Dados do cliente: nome, telefone e endereço de entrega.
      </Drawer>
    </>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Título', 'Editar cliente'),
    choice('placement', 'Lado', 'right', [['right', 'Direita'], ['left', 'Esquerda'], ['top', 'Topo'], ['bottom', 'Base']]),
    choice('size', 'Tamanho', 'default', [['default', '378px'], ['large', '736px'], ['280', '280px']], { hint: 'Aqui ele nunca passa da janela.' }),
    choice('mask', 'Fundo', 'dim', [['dim', 'Escurecido'], ['blur', 'Desfocado'], ['none', 'Sem fundo', 'O resto da tela continua clicável.']]),
    bool('closable', 'Botão de fechar', true),
    bool('footer', 'Rodapé', true),
    bool('extra', 'Ação no topo'),
    bool('loading', 'Carregando'),
    bool('resizable', 'Redimensionável', false, { hint: 'Arraste a borda.' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Painel que desliza da borda por cima da página, para uma tarefa <b>ligada ao que está atrás</b>.</>}
      sections={[
        {
          title: 'Drawer ou Modal',
          good: { caption: 'Formulário que se consulta junto da lista.', node: <p>Editar um cliente ao lado da tabela</p> },
          bad: { caption: 'Para um sim ou não, um painel inteiro é demais.', node: <p>"Excluir?" num drawer</p> },
        },
      ]}
      tips={['Com alterações não salvas, confirme antes de fechar.', 'Rodapé para a ação principal; Esc fecha.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'Drawer'],
      extraImports: [line("import { useState } from 'react'")],
      setup: lines('const [open, setOpen] = useState(false)', ''),
      body: [
        line('<>'),
        line('  <Button onClick={() => setOpen(true)}>Abrir painel</Button>'),
        ...jsx(
          'Drawer',
          [
            str('title', v.title, ''),
            line('open={open}'),
            line('onClose={() => setOpen(false)}'),
            str('placement', v.placement, 'right'),
            v.size === '280' ? num('size', 280, 378) : str('size', v.size, 'default'),
            v.mask === 'none' && { key: 'mask', text: 'mask={false}' },
            v.mask === 'blur' && { key: 'mask', text: 'mask={{ blur: true }}' },
            !v.closable && { key: 'closable', text: 'closable={false}' },
            !!v.footer && { key: 'footer', text: 'footer={<Button type="primary">Salvar</Button>}' },
            !!v.extra && { key: 'extra', text: 'extra={<Button>Ajuda</Button>}' },
            flag('loading', v.loading),
            flag('resizable', v.resizable),
          ],
          lines('Dados do cliente.'),
        ).map((l) => ({ ...l, text: `  ${l.text}` })),
        line('</>'),
      ],
    }),
  props: propTable<DrawerProps>()([
    { name: 'open', type: 'boolean', default: 'false', description: 'Aberto.' },
    { name: 'onClose', type: '(e) => void', default: '—', description: 'Pedido para fechar.' },
    { name: 'title', type: 'ReactNode', default: '—', description: 'Título.' },
    { name: 'placement', type: "'top' | 'right' | 'bottom' | 'left'", default: "'right'", description: 'De onde sai.' },
    { name: 'size', type: "'default' | 'large' | number | string", default: "'default'", description: 'Largura ou altura.' },
    { name: 'footer', type: 'ReactNode', default: '—', description: 'Rodapé.' },
    { name: 'extra', type: 'ReactNode', default: '—', description: 'Canto do topo.' },
    { name: 'mask', type: 'boolean | { enabled, blur, closable }', default: 'true', description: 'Fundo.' },
    { name: 'closable', type: 'boolean | { placement }', default: 'true', description: 'Botão de fechar.' },
    { name: 'loading', type: 'boolean', default: 'false', description: 'Esqueleto.' },
    { name: 'resizable', type: 'boolean | objeto', default: '—', description: 'Arrastar para redimensionar.' },
    { name: 'destroyOnHidden', type: 'boolean', default: 'false', description: 'Descarta o conteúdo ao fechar.' },
  ]),
}

export default doc
