import Button from '@cloudscape-design/components/button'
import Dialog, { type DialogProps } from '@cloudscape-design/components/dialog'
import SpaceBetween from '@cloudscape-design/components/space-between'
import { useState } from 'react'
import { propTable } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [open, setOpen] = useState(true)
  if (!open) return <Button onClick={() => setOpen(true)}>Mostrar a pergunta</Button>
  return (
    <div className="cs-field">
      <Dialog
        header={String(values.header)}
        onDismiss={() => setOpen(false)}
        i18nStrings={{ dismissAriaLabel: 'Fechar' }}
        headerActions={values.actions ? <Button variant="icon" iconName="settings" ariaLabel="Configurar" /> : undefined}
        footer={
          values.footer ? (
            <SpaceBetween direction="horizontal" size="xs">
              <Button variant="primary" onClick={() => setOpen(false)}>
                Sim, mover
              </Button>
              <Button onClick={() => setOpen(false)}>Agora não</Button>
            </SpaceBetween>
          ) : undefined
        }
      >
        {String(values.text)}
      </Dialog>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('header', 'Título', 'Mover mensagens?', { prop: 'header' }),
    txt('text', 'Texto', 'Há 12 mensagens na fila de falhas.', { prop: 'children' }),
    bool('footer', 'Respostas no rodapé', true, { prop: 'footer' }),
    bool('actions', 'Ação no título', false, { prop: 'headerActions' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Uma pergunta ou decisão <b>sem bloquear a página</b>: o resto continua utilizável. Se a resposta for obrigatória
          para seguir, use Modal.
        </>
      }
      sections={[
        {
          title: 'Posição',
          good: { caption: 'Perto do conteúdo a que se refere, com respostas claras.', node: <Demo values={{ header: 'Mover mensagens?', text: 'Há 12 na fila de falhas.', footer: true }} /> },
          bad: { caption: 'Exclusão sem volta pede um Modal.', node: <Demo values={{ header: 'Excluir a fila?', text: 'Não dá para desfazer.', footer: true }} /> },
        },
      ]}
      tips={['Deixe sempre uma forma de fechar.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Dialog', ...(v.footer || v.actions ? ['Button'] : []), ...(v.footer ? ['SpaceBetween'] : [])],
      extraImports: [useStateImport],
      setup: ['const [open, setOpen] = useState(true)', 'if (!open) return null'],
      body: [
        '<Dialog',
        `  header={${JSON.stringify(v.header)}}`,
        '  onDismiss={() => setOpen(false)}',
        "  i18nStrings={{ dismissAriaLabel: 'Fechar' }}",
        on('actions', v.actions, '  headerActions={<Button variant="icon" iconName="settings" ariaLabel="Configurar" />}'),
        on('footer', v.footer, '  footer={'),
        on('footer', v.footer, '    <SpaceBetween direction="horizontal" size="xs">'),
        on('footer', v.footer, '      <Button variant="primary">Sim, mover</Button>'),
        on('footer', v.footer, '      <Button onClick={() => setOpen(false)}>Agora não</Button>'),
        on('footer', v.footer, '    </SpaceBetween>'),
        on('footer', v.footer, '  }'),
        '>',
        `  {${JSON.stringify(v.text)}}`,
        '</Dialog>',
      ],
    }),
  props: propTable<DialogProps>()([
    { name: 'header', type: 'ReactNode', default: '—', description: 'A pergunta.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Detalhes.' },
    { name: 'footer', type: 'ReactNode', default: '—', description: 'Respostas.' },
    { name: 'headerActions', type: 'ReactNode', default: '—', description: 'Ações no título.' },
    { name: 'onDismiss', type: '() => void', default: '—', description: 'Fechar.' },
    { name: 'i18nStrings', type: '{ dismissAriaLabel }', default: '—', description: 'Nome do botão de fechar.' },
  ]),
}

export default doc
