import { Button, Drawer, type DrawerProps } from 'tdesign-react'
import { useState } from 'react'
import { flag, jsx, line, propTable, raw, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lines } from '../kit'

function Demo({ values: v }: { values: Values }) {
  const [open, setOpen] = useState(false)
  const vertical = v.placement === 'top' || v.placement === 'bottom'
  return (
    <>
      <Button onClick={() => setOpen(true)}>Ver detalhes</Button>
      <Drawer
        visible={open}
        header={v.header ? 'Pedido 2026-0312' : false}
        placement={v.placement as DrawerProps['placement']}
        // Em cima e embaixo, a medida é a altura.
        size={vertical ? '50%' : String(v.size)}
        showOverlay={v.overlay as boolean}
        closeOnOverlayClick={v.overlayClose as boolean}
        closeBtn={v.closeBtn as boolean}
        footer={v.footer as boolean}
        sizeDraggable={v.resize as boolean}
        confirmBtn="Salvar"
        cancelBtn="Fechar"
        onConfirm={() => setOpen(false)}
        onClose={() => setOpen(false)}
      >
        Cliente: Ana Lima. Situação: enviado.
      </Drawer>
    </>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('placement', 'Lado', 'right', [['right', 'Direita'], ['left', 'Esquerda'], ['top', 'Topo'], ['bottom', 'Base']], { prop: 'placement' }),
    choice('size', 'Largura', 'small', [['small', 'P'], ['medium', 'M'], ['large', 'G']], { prop: 'size' }),
    bool('header', 'Título', true, { prop: 'header' }),
    bool('footer', 'Rodapé', true, { prop: 'footer' }),
    bool('closeBtn', 'Botão de fechar', true, { prop: 'closeBtn' }),
    bool('overlay', 'Véu sobre a página', true, { prop: 'showOverlay' }),
    bool('overlayClose', 'Fecha no fundo', true, { prop: 'closeOnOverlayClick' }),
    bool('resize', 'Redimensionar arrastando', false, { prop: 'sizeDraggable' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Drawer é um <b>painel que entra pela borda</b> para complementar a página ou fazer uma tarefa curta sem sair dela.</>}
      sections={[
        {
          title: 'A página continua à vista',
          good: { caption: 'O painel ocupa uma parte e o contexto fica.', node: <div style={{ display: 'flex', gap: 4, width: 240, height: 80 }}><span className="td-block" style={{ flex: 2 }}>Lista</span><span className="td-block" style={{ flex: 1, border: '1px solid var(--td-brand-color)' }}>Painel</span></div> },
          bad: { caption: 'Cobrindo quase tudo, vira uma página disfarçada.', node: <div style={{ display: 'flex', gap: 4, width: 240, height: 80 }}><span className="td-block" style={{ flex: 1 }} /><span className="td-block" style={{ flex: 12, border: '1px solid var(--td-brand-color)' }}>Painel</span></div> },
        },
      ]}
      tips={['Pode cobrir a página toda ou só a área em que se está trabalhando.', 'Para uma pergunta rápida, Dialog ou Popconfirm servem melhor.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'Drawer'],
      extraImports: [line("import { useState } from 'react'")],
      setup: lines('const [open, setOpen] = useState(false)'),
      body: [
        line('<>'),
        line('  <Button onClick={() => setOpen(true)}>Ver detalhes</Button>'),
        ...jsx(
          'Drawer',
          [
            line('visible={open}'),
            v.header ? line('header="Pedido 2026-0312"', 'header') : line('header={false}', 'header'),
            str('placement', v.placement, 'right'),
            str('size', v.size, 'small'),
            raw('footer', !v.footer, 'footer={false}'),
            flag('closeBtn', v.closeBtn),
            raw('overlay', !v.overlay, 'showOverlay={false}'),
            raw('overlayClose', !v.overlayClose, 'closeOnOverlayClick={false}'),
            raw('resize', v.resize, 'sizeDraggable'),
            line('confirmBtn="Salvar"'),
            line('cancelBtn="Fechar"'),
            line('onConfirm={() => setOpen(false)}'),
            line('onClose={() => setOpen(false)}'),
          ],
          [line('Cliente: Ana Lima.')],
        ).map((l) => ({ ...l, text: `  ${l.text}` })),
        line('</>'),
      ],
    }),
  props: propTable<DrawerProps>()([
    { name: 'visible', type: 'boolean', default: 'false', description: 'Aberto ou não.' },
    { name: 'header', type: 'TNode', default: 'true', description: 'Título.' },
    { name: 'placement', type: "'left' | 'right' | 'top' | 'bottom'", default: "'right'", description: 'Borda de entrada.' },
    { name: 'size', type: 'string', default: "'small'", description: "'small', 'medium', 'large' ou medida CSS." },
    { name: 'mode', type: "'overlay' | 'push'", default: "'overlay'", description: 'Por cima ou empurrando o conteúdo.' },
    { name: 'footer', type: 'TNode', default: 'true', description: 'Rodapé.' },
    { name: 'confirmBtn', type: 'string | ButtonProps | TNode', default: '—', description: 'Botão principal.' },
    { name: 'cancelBtn', type: 'string | ButtonProps | TNode', default: '—', description: 'Botão de desistir.' },
    { name: 'closeBtn', type: 'TNode', default: '—', description: 'Botão de fechar.' },
    { name: 'showOverlay', type: 'boolean', default: 'true', description: 'Véu atrás do painel.' },
    { name: 'closeOnOverlayClick', type: 'boolean', default: '—', description: 'Clicar fora fecha.' },
    { name: 'sizeDraggable', type: 'boolean | { max, min }', default: 'false', description: 'Muda o tamanho arrastando.' },
    { name: 'destroyOnClose', type: 'boolean', default: 'false', description: 'Desmonta ao fechar.' },
    { name: 'onClose', type: '(context) => void', default: '—', description: 'Pediu para fechar.' },
  ]),
}

export default doc
