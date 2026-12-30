import { useState } from 'react'
import { TextInput, type TextInputProps } from '@patternfly/react-core'
import { SearchIcon } from '@patternfly/react-icons'
import { flag, jsx, line, propTable, raw, str } from '../../code'
import { bool, choice, select, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState(String(values.value))
  return (
    <TextInput
      aria-label="Nome do projeto"
      type={values.type as TextInputProps['type']}
      value={value}
      placeholder={String(values.placeholder)}
      validated={values.validated as TextInputProps['validated']}
      isDisabled={values.isDisabled as boolean}
      readOnlyVariant={values.readOnly === '' ? undefined : (values.readOnly as TextInputProps['readOnlyVariant'])}
      customIcon={values.customIcon ? <SearchIcon /> : undefined}
      isStartTruncated={values.isStartTruncated as boolean}
      onChange={(_, v) => setValue(v)}
    />
  )
}

const doc: ComponentDoc = {
  controls: [
    select('type', 'Tipo', 'text', ['text', 'email', 'number', 'password', 'url', 'search', 'tel']),
    txt('value', 'Valor', '', { hint: 'Valor inicial; depois digite no campo.' }),
    txt('placeholder', 'Texto de exemplo', 'Exemplo: loja-web', { prop: 'placeholder' }),
    choice('validated', 'Validação', 'default', [['default', 'Normal'], ['success', 'Sucesso'], ['warning', 'Alerta'], ['error', 'Erro']]),
    choice('readOnly', 'Só leitura', '', [['', 'Não'], ['default', 'Com borda'], ['plain', 'Simples', 'Parece texto comum.']], { prop: 'readOnlyVariant' }),
    bool('customIcon', 'Ícone', false, { prop: 'customIcon' }),
    bool('isStartTruncated', 'Cortar o começo', false, { hint: 'Mostra o fim de caminhos e endereços longos.' }),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div className="ptf-field">
      <Demo key={String(values.value)} values={values} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Text input é para <b>uma linha curta</b> de texto livre. Se a resposta for longa, use Text area.
        </>
      }
      sections={[
        {
          title: 'Tamanho',
          good: { caption: 'A largura combina com o que se espera digitar.', node: <TextInput aria-label="CEP" placeholder="00000-000" style={{ width: 120 }} /> },
          bad: { caption: 'Um campo enorme para um CEP confunde.', node: <TextInput aria-label="CEP" placeholder="00000-000" /> },
        },
        {
          title: 'Valor conhecido',
          good: { caption: 'Já preenchido com o que o sistema sabe.', node: <TextInput aria-label="Porta" value="8080" onChange={() => {}} /> },
          bad: { caption: 'Vazio, obrigando a descobrir o padrão.', node: <TextInput aria-label="Porta" /> },
        },
      ]}
      tips={['Todo campo precisa de rótulo visível (FormGroup) ou aria-label.', 'Comece exemplos com “Exemplo:” para o leitor de tela não confundir com o rótulo.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['TextInput'],
      extraImports: [useStateImport, icons(!!v.customIcon && 'SearchIcon')],
      setup: [line(`const [value, setValue] = useState(${JSON.stringify(v.value)})`, 'value'), line('')],
      body: jsx('TextInput', [
        { text: 'aria-label="Nome do projeto"' },
        str('type', v.type, 'text'),
        { text: 'value={value}' },
        !!v.placeholder && str('placeholder', v.placeholder),
        str('validated', v.validated, 'default'),
        str('readOnly', v.readOnly, '', 'readOnlyVariant'),
        raw('customIcon', v.customIcon, 'customIcon={<SearchIcon />}'),
        flag('isStartTruncated', v.isStartTruncated),
        flag('isDisabled', v.isDisabled),
        { text: 'onChange={(_, v) => setValue(v)}' },
      ]),
    }),
  props: propTable<TextInputProps>()([
    { name: 'value', type: 'string | number', default: '—', description: 'Valor do campo.' },
    { name: 'onChange', type: '(event, value) => void', default: '—', description: 'A cada tecla.' },
    { name: 'type', type: "'text' | 'email' | 'number' | 'password' | …", default: "'text'", description: 'Tipo nativo do campo.' },
    { name: 'validated', type: "'default' | 'success' | 'warning' | 'error'", default: "'default'", description: 'Cor e ícone de validação.' },
    { name: 'isRequired', type: 'boolean', default: '—', description: 'Campo obrigatório.' },
    { name: 'isDisabled', type: 'boolean', default: '—', description: 'Desativa.' },
    { name: 'readOnlyVariant', type: "'default' | 'plain'", default: '—', description: 'Somente leitura.' },
    { name: 'customIcon', type: 'ReactNode', default: '—', description: 'Ícone dentro do campo.' },
    { name: 'isStartTruncated', type: 'boolean', default: '—', description: 'Corta o começo quando não cabe.' },
    { name: 'isExpanded', type: 'boolean', default: '—', description: 'Para campo que abre uma lista (junto de expandedProps).' },
  ]),
}

export default doc
