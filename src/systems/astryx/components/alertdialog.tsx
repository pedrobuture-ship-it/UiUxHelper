import { useState } from 'react'
import { AlertDialog, type AlertDialogProps } from '@astryxdesign/core/AlertDialog'
import { Button } from '@astryxdesign/core/Button'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [isOpen, setOpen] = useState(false)
  const inline = values.show === 'inline'
  return (
    <>
      {!inline && <Button label="Excluir projeto" variant="destructive" onClick={() => setOpen(true)} />}
      <AlertDialog
        isInline={inline}
        isOpen={inline || isOpen}
        onOpenChange={setOpen}
        title={String(values.title)}
        description={String(values.description)}
        actionLabel={String(values.actionLabel)}
        cancelLabel="Cancelar"
        actionVariant={values.actionVariant as AlertDialogProps['actionVariant']}
        isActionLoading={values.isActionLoading as boolean}
        onAction={() => setOpen(false)}
      />
    </>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('show', 'Mostrar', 'inline', [['inline', 'No quadro', 'isInline: só a aparência.'], ['modal', 'Ao clicar', 'Modal de verdade, cobre a tela toda.']], { prop: 'isInline' }),
    txt('title', 'Título', 'Excluir o projeto "Site"?'),
    txt('description', 'Consequência', 'As páginas e o histórico somem para sempre.'),
    txt('actionLabel', 'Botão de ação', 'Excluir projeto'),
    choice('actionVariant', 'Estilo da ação', 'destructive', [['destructive', 'Destrutiva'], ['primary', 'Principal']]),
    bool('isActionLoading', 'Em andamento'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>AlertDialog pede <b>confirmação antes de algo que não tem volta</b>: excluir, revogar acesso, descartar alterações.</>}
      sections={[
        {
          title: 'O botão diz a ação',
          good: { caption: '"Excluir projeto" é inequívoco, mesmo sem ler o resto.', node: <Button label="Excluir projeto" variant="destructive" /> },
          bad: { caption: '"OK" não diz o que vai acontecer.', node: <Button label="OK" variant="destructive" /> },
        },
      ]}
      tips={['Descreva a consequência.', 'O foco inicial fica no cancelar.', 'Enquanto o trabalho roda, mantenha aberto com isActionLoading.', 'Para o que não é destrutivo, use Dialog.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['AlertDialog', 'Button'],
      extraImports: [useStateImport],
      setup: ['const [isOpen, setOpen] = useState(false)', ''],
      body: [
        line('<>'),
        line('  <Button label="Excluir projeto" variant="destructive" onClick={() => setOpen(true)} />'),
        ...jsx('AlertDialog', [
          line('isOpen={isOpen}'),
          line('onOpenChange={setOpen}'),
          str('title', v.title),
          str('description', v.description),
          str('actionLabel', v.actionLabel),
          line('cancelLabel="Cancelar"'),
          str('actionVariant', v.actionVariant, 'destructive'),
          flag('isActionLoading', v.isActionLoading),
          line('onAction={() => setOpen(false)}'),
        ]).map((l) => ({ ...l, text: `  ${l.text}` })),
        line('</>'),
      ],
    }),
  props: propTable<AlertDialogProps>()([
    { name: 'isOpen', type: 'boolean', default: '—', description: 'Aberto.' },
    { name: 'onOpenChange', type: '(isOpen) => void', default: '—', description: 'Abrir e fechar.' },
    { name: 'title', type: 'string', default: '—', description: 'A pergunta.' },
    { name: 'description', type: 'string', default: '—', description: 'A consequência.' },
    { name: 'actionLabel', type: 'string', default: '—', description: 'Texto da ação.' },
    { name: 'onAction', type: '() => void', default: '—', description: 'Ação; não fecha sozinho.' },
    { name: 'cancelLabel', type: 'string', default: "'Cancel'", description: 'Texto de cancelar.' },
    { name: 'actionVariant', type: 'variante do Button', default: "'destructive'", description: 'Estilo.' },
    { name: 'isActionLoading', type: 'boolean', default: '—', description: 'Indicador no botão.' },
    { name: 'width', type: 'number | string', default: '400', description: 'Largura.' },
    { name: 'isInline', type: 'boolean', default: 'false', description: 'Sem modal, para prévias.' },
  ]),
}

export default doc
