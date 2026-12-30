import { Field, Input, type InputProps } from '@fluentui/react-components'
import { SearchRegular } from '@fluentui/react-icons'
import { iconImport, example, flag, jsx, propTable, raw, str } from '../../code'
import { bool, choice, PMG, select, txt, variant } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'

const appearances = {
  outline: 'O padrão.',
  underline: 'Só a linha de baixo, mais leve.',
  'filled-darker': 'Fundo mais escuro que a superfície.',
  'filled-lighter': 'Fundo mais claro, para superfícies escuras ou coloridas.',
}

const toProps = (v: Values): InputProps => ({
  appearance: v.appearance as InputProps['appearance'],
  size: v.size as InputProps['size'],
  type: v.type as InputProps['type'],
  placeholder: String(v.placeholder) || undefined,
  contentBefore: v.icon ? <SearchRegular /> : undefined,
  disabled: v.disabled as boolean,
})

const doc: ComponentDoc = {
  controls: [
    variant('appearance', 'Aparência', 'outline', appearances),
    select('type', 'Tipo', 'email', ['text', 'email', 'password', 'tel', 'url', 'number', 'date'], { hint: 'O tipo certo abre o teclado certo no celular.' }),
    txt('placeholder', 'Placeholder', 'nome@empresa.com', { hint: 'Só um exemplo de formato. O essencial vai no rótulo.' }),
    choice('size', 'Tamanho', 'medium', PMG),
    bool('icon', 'Ícone', false, { prop: 'contentBefore' }),
    bool('disabled', 'Desativado'),
  ],

  Preview: ({ values }) => (
    <Field className="wide" label="E-mail">
      <Input {...toProps(values)} />
    </Field>
  ),
  Sample: ({ option }) => <Input appearance={option as InputProps['appearance']} size="small" aria-label={option} style={{ width: 80 }} />,

  Usage: () => (
    <Usage
      intro={
        <>
          Para um <b>texto curto de uma linha</b>. Para várias linhas, <b>Textarea</b>. Use dentro de um{' '}
          <b>Field</b> para ter rótulo, ajuda e validação.
        </>
      }
      sections={[
        {
          title: 'Largura',
          good: { caption: 'A largura sugere o tamanho da resposta.', node: <Field label="CEP"><Input style={{ width: 120 }} /></Field> },
          bad: { caption: 'Um campo enorme para oito dígitos.', node: <Field label="CEP"><Input /></Field> },
        },
      ]}
      tips={['Todo placeholder vem acompanhado de um rótulo.', 'Placeholder sem ponto final.']}
    />
  ),

  code: (v) =>
    example({
      imports: ['Field', 'Input'],
      extraImports: [iconImport('icon', v.icon, 'SearchRegular')],
      body: jsx(
        'Field',
        [{ text: 'label="E-mail"' }],
        jsx('Input', [
          str('appearance', v.appearance, 'outline'),
          str('type', v.type, 'text'),
          str('placeholder', v.placeholder, ''),
          str('size', v.size, 'medium'),
          raw('icon', v.icon, 'contentBefore={<SearchRegular />}'),
          flag('disabled', v.disabled),
        ]),
      ),
    }),

  props: propTable<InputProps>()([
    { name: 'appearance', type: "'outline' | 'underline' | 'filled-darker' | 'filled-lighter'", default: "'outline'", description: 'Estilo visual.' },
    { name: 'type', type: "'text' | 'email' | 'password' | …", default: "'text'", description: 'Tipo do conteúdo.' },
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", description: 'Tamanho.' },
    { name: 'placeholder', type: 'string', default: '—', description: 'Dica de formato.' },
    { name: 'value', type: 'string', default: '—', description: 'Valor, quando controlado.' },
    { name: 'defaultValue', type: 'string', default: '—', description: 'Valor inicial.' },
    { name: 'contentBefore', type: 'Slot', default: '—', description: 'Conteúdo antes do texto. Há também contentAfter.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativado.' },
  ]),
}

export default doc
