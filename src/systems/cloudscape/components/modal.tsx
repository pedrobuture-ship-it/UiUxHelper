import Box from '@cloudscape-design/components/box'
import Button from '@cloudscape-design/components/button'
import Modal, { type ModalProps } from '@cloudscape-design/components/modal'
import SpaceBetween from '@cloudscape-design/components/space-between'
import { useState } from 'react'
import { propTable } from '../../code'
import { bool, choice, select, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { useModalRoot } from '../context'
import { example, on, useStateImport } from '../kit'

function Demo({ values, label = 'Excluir fila' }: { values: Values; label?: string }) {
  const [open, setOpen] = useState(false)
  const [root, rootNode] = useModalRoot()
  return (
    <>
      <Button onClick={() => setOpen(true)}>{label}</Button>
      {rootNode}
      {root && (
        <Modal
          modalRoot={root}
          visible={open}
          onDismiss={() => setOpen(false)}
          size={values.size as ModalProps['size']}
          position={values.position as ModalProps['position']}
          header={String(values.header)}
          hideDismissButton={values.hideDismissButton as boolean}
          disableContentPaddings={values.disableContentPaddings as boolean}
          footer={
            values.footer ? (
              <Box float="right">
                <SpaceBetween direction="horizontal" size="xs">
                  <Button variant="link" onClick={() => setOpen(false)}>
                    Cancelar
                  </Button>
                  <Button variant="primary" onClick={() => setOpen(false)}>
                    Excluir
                  </Button>
                </SpaceBetween>
              </Box>
            ) : undefined
          }
        >
          {String(values.text)}
        </Modal>
      )}
    </>
  )
}

const text = 'A fila testes e as mensagens dela serão apagadas. Não dá para desfazer.'

const doc: ComponentDoc = {
  controls: [
    select('size', 'Tamanho', 'medium', [['small', 'small'], ['medium', 'medium'], ['large', 'large'], ['x-large', 'x-large'], ['max', 'max']]),
    choice('position', 'Posição', 'center', [
      ['center', 'Centro', 'O padrão.'],
      ['top', 'Topo', 'Para conteúdo que muda de altura.'],
    ]),
    txt('header', 'Título', 'Excluir fila', { prop: 'header' }),
    txt('text', 'Texto', text, { prop: 'children' }),
    bool('footer', 'Rodapé com ações', true, { prop: 'footer' }),
    bool('hideDismissButton', 'Sem botão de fechar'),
    bool('disableContentPaddings', 'Conteúdo sem margem'),
  ],
  Preview: ({ values }) => <Demo values={values} label="Abrir o modal" />,
  Usage: () => (
    <Usage
      intro={
        <>
          Janela que <b>bloqueia a página</b> até a pessoa decidir. Serve principalmente para confirmar ou cancelar uma
          escolha.
        </>
      }
      sections={[
        {
          title: 'Confirmação',
          good: { caption: 'Diz o que será apagado e o botão repete a ação.', node: <Demo values={{ header: 'Excluir fila', text, footer: true, size: 'medium' }} label="Ver o exemplo certo" /> },
          bad: { caption: 'Pergunta vaga, sem dizer a consequência.', node: <Demo values={{ header: 'Atenção', text: 'Tem certeza?', footer: true, size: 'medium' }} label="Ver o exemplo a evitar" /> },
        },
      ]}
      tips={['Confirme o resultado com um Flashbar depois de fechar.', 'Se a página puder continuar em uso, prefira Dialog.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Modal', 'Button', ...(v.footer ? ['Box', 'SpaceBetween'] : [])],
      extraImports: [useStateImport],
      setup: ['const [visible, setVisible] = useState(false)'],
      body: [
        '<>',
        '  <Button onClick={() => setVisible(true)}>Excluir fila</Button>',
        '  <Modal',
        '    visible={visible}',
        '    onDismiss={() => setVisible(false)}',
        on('size', v.size !== 'medium', `    size="${v.size}"`),
        on('position', v.position !== 'center', `    position="${v.position}"`),
        `    header={${JSON.stringify(v.header)}}`,
        on('hideDismissButton', v.hideDismissButton, '    hideDismissButton'),
        on('disableContentPaddings', v.disableContentPaddings, '    disableContentPaddings'),
        on('footer', v.footer, '    footer={'),
        on('footer', v.footer, '      <Box float="right">'),
        on('footer', v.footer, '        <SpaceBetween direction="horizontal" size="xs">'),
        on('footer', v.footer, '          <Button variant="link" onClick={() => setVisible(false)}>Cancelar</Button>'),
        on('footer', v.footer, '          <Button variant="primary">Excluir</Button>'),
        on('footer', v.footer, '        </SpaceBetween>'),
        on('footer', v.footer, '      </Box>'),
        on('footer', v.footer, '    }'),
        '  >',
        `    {${JSON.stringify(v.text)}}`,
        '  </Modal>',
        '</>',
      ],
    }),
  props: propTable<ModalProps>()([
    { name: 'visible', type: 'boolean', default: '—', description: 'Aberto ou não.' },
    { name: 'onDismiss', type: '({ detail: { reason } }) => void', default: '—', description: 'Pedido de fechar.' },
    { name: 'header', type: 'ReactNode', default: '—', description: 'Título.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Conteúdo.' },
    { name: 'footer', type: 'ReactNode', default: '—', description: 'Ações.' },
    { name: 'size', type: "'small' | 'medium' | 'large' | 'x-large' | 'xx-large' | 'max'", default: "'medium'", description: 'Largura.' },
    { name: 'position', type: "'center' | 'top'", default: "'center'", description: 'Onde abre.' },
    { name: 'hideDismissButton', type: 'boolean', default: 'false', description: 'Sem o X.' },
    { name: 'disableContentPaddings', type: 'boolean', default: '—', description: 'Conteúdo sem margem.' },
    { name: 'modalRoot', type: 'HTMLElement', default: '—', description: 'Onde montar, em vez do body.' },
  ]),
}

export default doc
