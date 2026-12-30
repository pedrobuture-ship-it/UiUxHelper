import { useState } from 'react'
import { FileInput, type FileInputProps } from '@astryxdesign/core/FileInput'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, fieldControls, fieldDocs, fieldLines, fieldProps, sizes, useStateImport, type Size } from '../kit'

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState<File | File[] | null>(null)
  return (
    <div className="ax-wide">
      <FileInput
        key={String(values.isMultiple)}
        {...fieldProps(values)}
        value={value}
        onChange={setValue}
        mode={values.mode as FileInputProps['mode']}
        isMultiple={values.isMultiple as boolean}
        accept={String(values.accept) || undefined}
        maxSize={values.maxSize ? 1024 * 1024 : undefined}
        size={values.size as Size}
        isLoading={values.isLoading as boolean}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('Comprovante', 'PDF ou imagem.'),
    choice('mode', 'Formato', 'input', [['input', 'Campo'], ['dropzone', 'Área de soltar']]),
    choice('accept', 'Aceita', '', [['', 'Tudo'], ['image/*', 'Imagens'], ['.pdf', 'PDF']]),
    sizes(),
    bool('isMultiple', 'Vários arquivos'),
    bool('maxSize', 'Até 1 MB', false, { hint: 'Arquivos maiores são recusados com mensagem.' }),
    bool('isLoading', 'Carregando'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>FileInput escolhe arquivos do aparelho, num campo compacto ou numa <b>área de arrastar e soltar</b>. Nada é enviado sozinho.</>}
      sections={[
        {
          title: 'Regras à vista',
          good: { caption: 'Formato e tamanho ditos antes.', node: <FileInput label="Foto" description="JPG ou PNG, até 2 MB." accept="image/*" value={null} onChange={() => {}} /> },
          bad: { caption: 'A pessoa só descobre a regra depois de errar.', node: <FileInput label="Arquivo" value={null} onChange={() => {}} /> },
        },
      ]}
      tips={['accept é uma ajuda; confira o arquivo também no servidor.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['FileInput'],
      extraImports: [useStateImport],
      setup: ['const [value, setValue] = useState<File | File[] | null>(null)', ''],
      body: jsx('FileInput', [
        ...fieldLines(v),
        line('value={value}'),
        line('onChange={setValue}'),
        str('mode', v.mode, 'input'),
        str('accept', v.accept, ''),
        str('size', v.size, 'md'),
        flag('isMultiple', v.isMultiple),
        flag('maxSize', v.maxSize, 'maxSize={1024 * 1024}'),
        flag('isLoading', v.isLoading),
      ]),
    }),
  props: propTable<FileInputProps>()([
    ...fieldDocs,
    { name: 'value', type: 'File | File[] | null', default: '—', description: 'Arquivos escolhidos.' },
    { name: 'onChange', type: '(files) => void', default: '—', description: 'Chamado ao escolher ou remover.' },
    { name: 'mode', type: "'input' | 'dropzone'", default: "'input'", description: 'Campo ou área de soltar.' },
    { name: 'accept', type: 'string', default: '—', description: 'Tipos aceitos, como no HTML.' },
    { name: 'isMultiple', type: 'boolean', default: 'false', description: 'Vários arquivos.' },
    { name: 'maxSize', type: 'number (bytes)', default: '—', description: 'Tamanho máximo.' },
    { name: 'maxFiles', type: 'number', default: '—', description: 'Quantidade máxima.' },
    { name: 'placeholder', type: 'string', default: "'Choose file'", description: 'Texto sem arquivo.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Altura no modo campo.' },
    { name: 'isLoading', type: 'boolean', default: 'false', description: 'Indicador de andamento.' },
  ]),
}

export default doc
