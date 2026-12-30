import { BrUpload, type BrUploadProps } from '@govbr-ds/react-components'
import { flag, jsx, propTable, str, num } from '../../code'
import { bool, range, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const toProps = (v: Values): BrUploadProps => ({
  label: String(v.label),
  buttonLabel: String(v.buttonLabel) || undefined,
  helpText: String(v.helpText) || undefined,
  multiple: v.multiple as boolean,
  maxFiles: v.multiple ? Number(v.maxFiles) : undefined,
  disabled: v.disabled as boolean,
})

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Rótulo', 'Comprovante de residência'),
    txt('buttonLabel', 'Texto do botão', 'Escolher arquivo'),
    txt('helpText', 'Ajuda', 'PDF ou JPG de até 2 MB.'),
    bool('multiple', 'Vários arquivos'),
    range('maxFiles', 'Máximo de arquivos', 3, [1, 10, 1]),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div style={{ width: '100%', maxWidth: 360, textAlign: 'left' }}>
      <BrUpload key={String(values.multiple)} id="gv-upload" {...toProps(values)} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Envio de arquivos. Nesta vitrine <b>nada é enviado</b>: o arquivo escolhido só aparece na lista, dentro do seu navegador.
        </>
      }
      sections={[
        {
          title: 'Regras antes',
          good: { caption: 'Formato e tamanho ditos antes da escolha.', node: <BrUpload id="gv-up-a" label="Comprovante" helpText="PDF até 2 MB." /> },
          bad: { caption: 'A pessoa só descobre o limite quando dá erro.', node: <BrUpload id="gv-up-b" label="Comprovante" /> },
        },
      ]}
      tips={['Aceite foto tirada pelo celular.', 'Diga qual documento serve, com exemplos.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['BrUpload'],
      body: jsx('BrUpload', [
        str('label', v.label),
        !!v.buttonLabel && str('buttonLabel', v.buttonLabel),
        !!v.helpText && str('helpText', v.helpText),
        flag('multiple', v.multiple),
        !!v.multiple && num('maxFiles', v.maxFiles),
        flag('disabled', v.disabled),
      ]),
    }),
  props: propTable<BrUploadProps>()([
    { name: 'label', type: 'ReactNode', default: '—', description: 'Rótulo.' },
    { name: 'buttonLabel', type: 'string', default: '—', description: 'Texto do botão.' },
    { name: 'helpText', type: 'ReactNode', default: '—', description: 'Formatos e limites.' },
    { name: 'multiple', type: 'boolean', default: 'false', description: 'Aceita vários.' },
    { name: 'maxFiles', type: 'number', default: '—', description: 'Máximo de arquivos.' },
    { name: 'maxFileSize', type: 'number', default: '—', description: 'Tamanho máximo, em bytes.' },
    { name: 'accept', type: 'string', default: '—', description: 'Tipos aceitos, como ".pdf".' },
    { name: 'onChange', type: '(files: File[]) => void', default: '—', description: 'Arquivos escolhidos.' },
  ]),
}

export default doc
