import ButtonGroup from '@cloudscape-design/components/button-group'
import FileTokenGroup from '@cloudscape-design/components/file-token-group'
import PromptInput, { type PromptInputProps } from '@cloudscape-design/components/prompt-input'
import Box from '@cloudscape-design/components/box'
import { useState } from 'react'
import { propTable } from '../../code'
import { bool, range, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { Field } from '../demo'
import { example, fieldControls, inField, lines, on, useStateImport } from '../kit'

const file = () => new File(['fila,mensagens\npedidos,42\n'], 'filas.csv', { type: 'text/csv', lastModified: Date.UTC(2026, 0, 2) })

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState('')
  const [sent, setSent] = useState('')
  const [files, setFiles] = useState([file()])
  return (
    <Field values={values}>
      <PromptInput
        value={value}
        onChange={({ detail }) => setValue(detail.value)}
        onAction={() => {
          setSent(value)
          setValue('')
        }}
        placeholder={String(values.placeholder ?? '')}
        ariaLabel="Pergunta ao assistente"
        actionButtonIconName={values.action ? 'send' : undefined}
        actionButtonAriaLabel="Enviar"
        disableActionButton={!value}
        disabled={values.disabled as boolean}
        maxRows={Number(values.maxRows) || undefined}
        secondaryActions={
          values.secondary ? <ButtonGroup variant="icon" ariaLabel="Anexos" items={[{ type: 'icon-button', id: 'anexar', iconName: 'upload', text: 'Anexar arquivo' }]} /> : undefined
        }
        secondaryContent={
          values.files && files.length ? (
            <FileTokenGroup alignment="horizontal" items={files.map((f) => ({ file: f }))} onDismiss={({ detail }) => setFiles(files.filter((_, i) => i !== detail.fileIndex))} />
          ) : undefined
        }
      />
      {sent ? <Box color="text-body-secondary">Enviado: {sent}</Box> : null}
    </Field>
  )
}

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('Pergunte algo'),
    txt('placeholder', 'Texto de exemplo', 'Como reduzo a fila?'),
    bool('action', 'Botão de enviar', true, { prop: 'actionButtonIconName' }),
    bool('secondary', 'Ação secundária', false, { prop: 'secondaryActions' }),
    bool('files', 'Anexo', false, { prop: 'secondaryContent' }),
    range('maxRows', 'Linhas no máximo', 3, [1, 8, 1]),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          O campo onde a pessoa escreve um <b>pedido ou comando</b> para um assistente de IA.
        </>
      }
      sections={[
        {
          title: 'Envio',
          good: { caption: 'Botão de enviar à vista.', node: <Demo values={{ fieldLabel: 'Pergunte algo', action: true }} /> },
          bad: { caption: 'Sem botão nem instrução, não se sabe como enviar.', node: <Demo values={{ fieldLabel: 'Pergunte algo' }} /> },
        },
      ]}
      tips={['Sem botão, explique como enviar.', 'Para limite de caracteres, use o texto de restrição do Form field.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['FormField', 'PromptInput', ...(v.secondary ? ['ButtonGroup'] : []), ...(v.files ? ['FileTokenGroup'] : [])],
      extraImports: [useStateImport],
      setup: ["const [value, setValue] = useState('')", !!v.files && "const file = new File(['pedidos,42'], 'filas.csv', { type: 'text/csv' })"],
      body: inField(
        v,
        lines([
          '<PromptInput',
          '  value={value}',
          '  onChange={({ detail }) => setValue(detail.value)}',
          "  onAction={() => setValue('')}",
          on('placeholder', v.placeholder, `  placeholder={${JSON.stringify(v.placeholder)}}`),
          on('action', v.action, '  actionButtonIconName="send"'),
          on('action', v.action, '  actionButtonAriaLabel="Enviar"'),
          on('disabled', v.disabled, '  disabled'),
          on('maxRows', Number(v.maxRows) !== 3, `  maxRows={${v.maxRows}}`),
          on('secondary', v.secondary, "  secondaryActions={<ButtonGroup variant=\"icon\" items={[{ type: 'icon-button', id: 'anexar', iconName: 'upload', text: 'Anexar' }]} />}"),
          on('files', v.files, '  secondaryContent={<FileTokenGroup items={[{ file }]} onDismiss={() => {}} />}'),
          '/>',
        ]),
      ),
    }),
  props: propTable<PromptInputProps>()([
    { name: 'value', type: 'string', default: '—', description: 'Texto.' },
    { name: 'onChange', type: '({ detail: { value } }) => void', default: '—', description: 'Digitação.' },
    { name: 'onAction', type: '({ detail: { value } }) => void', default: '—', description: 'Enviar.' },
    { name: 'actionButtonIconName', type: 'IconProps.Name', default: '—', description: 'Mostra o botão com este ícone.' },
    { name: 'actionButtonAriaLabel', type: 'string', default: '—', description: 'Nome do botão.' },
    { name: 'disableActionButton', type: 'boolean', default: '—', description: 'Botão desativado.' },
    { name: 'secondaryActions', type: 'ReactNode', default: '—', description: 'Ações extras.' },
    { name: 'secondaryContent', type: 'ReactNode', default: '—', description: 'Anexos e similares.' },
    { name: 'minRows', type: 'number', default: '1', description: 'Altura inicial.' },
    { name: 'maxRows', type: 'number', default: '3', description: 'Altura máxima antes de rolar.' },
    { name: 'menus', type: 'MenuDefinition[]', default: '—', description: 'Menções e comandos.' },
    { name: 'tokens', type: 'ReadonlyArray<InputToken>', default: '—', description: 'Conteúdo com menções.' },
    { name: 'disabled', type: 'boolean', default: '—', description: 'Desativado.' },
  ]),
}

export default doc
