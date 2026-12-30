import { useState } from 'react'
import { TextInput, type TextInputProps } from '@astryxdesign/core/TextInput'
import { Mail } from 'lucide-react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, fieldControls, fieldDocs, fieldLines, fieldProps, lucide, sizes, useStateImport, type Size } from '../kit'

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState('')
  return (
    <div className="ax-narrow">
      <TextInput
        {...fieldProps(values)}
        type={values.type as TextInputProps['type']}
        value={value}
        onChange={setValue}
        size={values.size as Size}
        placeholder={String(values.placeholder) || undefined}
        hasClear={values.hasClear as boolean}
        isLoading={values.isLoading as boolean}
        startIcon={values.startIcon ? <Mail size="1em" /> : undefined}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('E-mail', 'Usado para entrar na conta.'),
    choice('type', 'Tipo', 'text', [['text', 'Texto'], ['email', 'E-mail'], ['password', 'Senha'], ['search', 'Busca'], ['tel', 'Telefone'], ['url', 'Endereço']]),
    txt('placeholder', 'Exemplo dentro do campo', 'nome@exemplo.com.br'),
    sizes(),
    bool('startIcon', 'Ícone', false),
    bool('hasClear', 'Botão de limpar', false),
    bool('isLoading', 'Carregando'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>TextInput é para <b>uma linha</b> de texto. Para textos longos, TextArea.</>}
      sections={[
        {
          title: 'Rótulo',
          good: { caption: 'O rótulo fica visível.', node: <TextInput label="CEP" value="70040-010" onChange={() => {}} /> },
          bad: { caption: 'O exemplo some ao digitar e não serve de rótulo.', node: <TextInput label="CEP" isLabelHidden placeholder="CEP" value="" onChange={() => {}} /> },
        },
        {
          title: 'Erro',
          good: { caption: 'Diz o que corrigir.', node: <TextInput label="E-mail" value="ana@" onChange={() => {}} status={{ type: 'error', message: 'Falta o domínio depois do @.' }} /> },
          bad: { caption: 'Só "inválido" não ajuda.', node: <TextInput label="E-mail" value="ana@" onChange={() => {}} status={{ type: 'error', message: 'Inválido.' }} /> },
        },
      ]}
      tips={['Use a largura para sugerir o tamanho da resposta.', 'type="email", "tel" e "url" abrem o teclado certo no celular.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['TextInput'],
      extraImports: [useStateImport, !!v.startIcon && lucide('Mail')],
      setup: ["const [value, setValue] = useState('')", ''],
      body: jsx('TextInput', [
        ...fieldLines(v),
        str('type', v.type, 'text'),
        line('value={value}'),
        line('onChange={setValue}'),
        str('placeholder', v.placeholder, ''),
        str('size', v.size, 'md'),
        !!v.startIcon && line('startIcon={<Mail size="1em" />}', 'startIcon'),
        flag('hasClear', v.hasClear),
        flag('isLoading', v.isLoading),
      ]),
    }),
  props: propTable<TextInputProps>()([
    ...fieldDocs,
    { name: 'value', type: 'string', default: '—', description: 'Valor (controlado).' },
    { name: 'onChange', type: '(value, event) => void', default: '—', description: 'Chamado a cada mudança.' },
    { name: 'type', type: "'text' | 'password' | 'email' | 'search' | 'tel' | 'url'", default: "'text'", description: 'Tipo do campo.' },
    { name: 'placeholder', type: 'string', default: '—', description: 'Exemplo dentro do campo.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Altura.' },
    { name: 'startIcon', type: 'ReactNode | IconType', default: '—', description: 'Ícone no começo.' },
    { name: 'hasClear', type: 'boolean', default: 'false', description: 'Botão para apagar.' },
    { name: 'isLoading', type: 'boolean', default: 'false', description: 'Indicador de andamento.' },
    { name: 'isLabelHidden', type: 'boolean', default: 'false', description: 'Esconde o rótulo só visualmente.' },
    { name: 'disabledMessage', type: 'string', default: '—', description: 'Motivo de estar desativado.' },
  ]),
}

export default doc
