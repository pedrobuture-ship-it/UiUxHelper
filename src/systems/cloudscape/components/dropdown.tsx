import Box from '@cloudscape-design/components/box'
import Button from '@cloudscape-design/components/button'
import Dropdown, { type DropdownProps } from '@cloudscape-design/components/dropdown'
import { useState } from 'react'
import { propTable } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [open, setOpen] = useState(false)
  return (
    <div style={{ minHeight: 190, display: 'flex', alignItems: 'flex-start', justifyContent: 'center' }}>
      <Dropdown
        open={open}
        onOutsideClick={() => setOpen(false)}
        onFocusLeave={() => setOpen(false)}
        onEscape={() => setOpen(false)}
        minWidth={Number(values.minWidth) || undefined}
        trigger={
          <Button iconName={open ? 'caret-up-filled' : 'caret-down-filled'} iconAlign="right" ariaExpanded={open} onClick={() => setOpen(!open)}>
            Resumo da fila
          </Button>
        }
        header={values.header ? <Box padding="s" variant="h4">pedidos</Box> : undefined}
        content={<Box padding="s">42 mensagens aguardando.</Box>}
        footer={values.footer ? <Box padding="s">Atualizado agora</Box> : undefined}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('header', 'Cabeçalho', true, { prop: 'header' }),
    bool('footer', 'Rodapé', false, { prop: 'footer' }),
    range('minWidth', 'Largura mínima', 240, [0, 320, 20], { hint: '0 usa a do gatilho.' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          A base para <b>conteúdo que se abre preso a um gatilho</b>. Antes de usá-la, veja se um componente pronto já resolve:
          Button dropdown, Select, Multiselect ou Date picker.
        </>
      }
      sections={[
        {
          title: 'Quando montar o seu',
          good: { caption: 'Um resumo com conteúdo próprio.', node: <Demo values={{ header: true, minWidth: 220 }} /> },
          bad: { caption: 'Para uma lista de ações, o Button dropdown já traz o teclado.', node: <Button iconName="caret-down-filled" iconAlign="right">Ações</Button> },
        },
      ]}
      tips={['Feche com Esc, clique fora e saída do foco.', 'Controlar a abertura e a acessibilidade é por sua conta.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Dropdown', 'Button'],
      extraImports: [useStateImport],
      setup: ['const [open, setOpen] = useState(false)'],
      body: [
        '<Dropdown',
        '  open={open}',
        '  onOutsideClick={() => setOpen(false)}',
        '  onEscape={() => setOpen(false)}',
        on('minWidth', Number(v.minWidth) > 0, `  minWidth={${v.minWidth}}`),
        '  trigger={<Button ariaExpanded={open} onClick={() => setOpen(!open)}>Resumo da fila</Button>}',
        on('header', v.header, '  header={<div>pedidos</div>}'),
        '  content={<div>42 mensagens aguardando.</div>}',
        on('footer', v.footer, '  footer={<div>Atualizado agora</div>}'),
        '/>',
      ],
    }),
  props: propTable<DropdownProps>()([
    { name: 'trigger', type: 'ReactNode', default: '—', description: 'O que abre.' },
    { name: 'content', type: 'ReactNode', default: '—', description: 'Conteúdo.' },
    { name: 'header', type: 'ReactNode', default: '—', description: 'Topo fixo.' },
    { name: 'footer', type: 'ReactNode', default: '—', description: 'Base fixa.' },
    { name: 'open', type: 'boolean', default: '—', description: 'Aberto ou não.' },
    { name: 'onOutsideClick', type: '() => void', default: '—', description: 'Clique fora.' },
    { name: 'onFocusLeave', type: '() => void', default: '—', description: 'O foco saiu.' },
    { name: 'onEscape', type: '() => void', default: '—', description: 'Tecla Esc.' },
    { name: 'minWidth', type: 'number', default: '—', description: 'Largura mínima.' },
    { name: 'maxWidth', type: 'number', default: '—', description: 'Largura máxima.' },
    { name: 'expandToViewport', type: 'boolean', default: '—', description: 'Pode sair do contêiner.' },
  ]),
}

export default doc
